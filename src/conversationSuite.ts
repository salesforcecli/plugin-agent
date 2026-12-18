/*
 * Copyright 2026, Salesforce, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Messages, Org, SfError } from '@salesforce/core';
import type { ConversationTestCasesResponse, ConversationTester } from '@salesforce/agents';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'conversationSuite');

/** An agent from `--api-name` (and `--version`) or `--project-id`, or from a spec's `subjectName` (and `subjectVersion`). */
export type AgentSelection = { apiName?: string; version?: string; projectId?: string };

/**
 * Resolves an agent API name to the BotDefinition ID, and a version to the BotVersion ID. A project ID is used
 * as-is: the org maps an AiAuthoringBundleDef ID to its agent.
 * Without a version, `agentVersionId` is undefined, or with `latestVersion`, the newest version's ID (as a
 * conversation-level run needs one).
 * Exit code 2 when the agent or version isn't found, 4 when the lookup fails.
 */
export async function resolveAgentSelection(
  org: Org,
  selection: AgentSelection,
  apiVersion?: string,
  options: { latestVersion?: boolean } = {}
): Promise<{ agentId: string; agentVersionId?: string }> {
  if (selection.projectId) {
    return { agentId: selection.projectId };
  }
  const apiName = selection.apiName!;
  const connection = org.getConnection(apiVersion);
  const query = async (soql: string): Promise<Array<{ Id: string }>> => {
    try {
      return (await connection.query<{ Id: string }>(soql)).records;
    } catch (e) {
      throw new SfError(
        messages.getMessage('error.agentLookupFailed', [SfError.wrap(e).message]),
        'AgentLookupFailed',
        [],
        4,
        e
      );
    }
  };

  const agents = await query(`SELECT Id FROM BotDefinition WHERE DeveloperName = '${escapeSoql(apiName)}'`);
  if (agents.length === 0) {
    throw new SfError(messages.getMessage('error.agentNotFound', [apiName]), 'AgentNotFound', [], 2);
  }
  const agentId = agents[0].Id;
  if (!selection.version) {
    if (!options.latestVersion) {
      return { agentId };
    }
    const latest = await query(
      `SELECT Id FROM BotVersion WHERE BotDefinitionId = '${agentId}' ORDER BY VersionNumber DESC LIMIT 1`
    );
    if (latest.length === 0) {
      throw new SfError(messages.getMessage('error.noAgentVersion', [apiName]), 'AgentVersionNotFound', [], 2);
    }
    return { agentId, agentVersionId: latest[0].Id };
  }

  const versions = await query(
    `SELECT Id FROM BotVersion WHERE BotDefinitionId = '${agentId}' AND DeveloperName = '${escapeSoql(
      selection.version
    )}'`
  );
  if (versions.length === 0) {
    throw new SfError(
      messages.getMessage('error.agentVersionNotFound', [selection.version, apiName]),
      'AgentVersionNotFound',
      [],
      2
    );
  }
  return { agentId, agentVersionId: versions[0].Id };
}

/**
 * Gets a saved suite's test cases. Exit code 2 when the suite isn't found or isn't a conversation-level suite,
 * 4 for other failures.
 */
export async function getSavedSuite(
  tester: ConversationTester,
  suiteId: string
): Promise<ConversationTestCasesResponse> {
  try {
    return await tester.getTestCases(suiteId);
  } catch (e) {
    throw toSuiteError(e, suiteId, (reason) => messages.getMessage('error.getSuiteFailed', [reason]));
  }
}

/**
 * The suite's name from the agent's list of conversation-level suites, or `undefined` when it isn't in the list.
 * The API doesn't return a suite's name with its test cases. Exit code 4 when the list can't be read, so a failed
 * lookup isn't mistaken for a suite that isn't the agent's.
 */
export async function findSuiteName(
  tester: ConversationTester,
  agentId: string,
  suiteId: string
): Promise<string | undefined> {
  try {
    const suites = await tester.listTestSuites(agentId);
    return suites.find((suite) => sameId(suite.testSuiteId, suiteId))?.name;
  } catch (e) {
    const wrapped = SfError.wrap(e);
    if (isUnsupported(wrapped)) {
      throw new SfError(messages.getMessage('error.notSupported', [wrapped.message]), 'NotSupported', [], 4, wrapped);
    }
    throw new SfError(
      messages.getMessage('error.listSuitesFailed', [wrapped.message]),
      'SuiteLookupFailed',
      [],
      4,
      wrapped
    );
  }
}

/** How messages name a suite: `"Name" (ID)`, or just the ID when the name isn't known. */
export const suiteLabel = (suiteId: string, name?: string): string => (name ? `"${name}" (${suiteId})` : suiteId);

/** Compares a 15- or 18-character ID with another. */
export const sameId = (a: string, b: string): boolean => a.substring(0, 15) === b.substring(0, 15);

/**
 * Core's messages for a suite that doesn't exist ("Test suite not found for workbook: …", NOT_FOUND) and for a
 * malformed ID ("Invalid testSuiteId format. …", BAD_REQUEST). Kept narrow so that other "not found" or "invalid"
 * messages, such as a field's, aren't reported as a missing suite.
 */
const SUITE_NOT_FOUND = /test suite not found|invalid testSuiteId/i;

/**
 * Maps an error from reading a suite to an exit code. Not for PATCH errors: those are about the changes, not
 * the suite, which was just read.
 * - 2: the suite isn't found, isn't a conversation-level suite, or the ID isn't valid.
 * - 4: the org doesn't have the API, or another failure, reported with `failedMessage(reason)`.
 */
export function toSuiteError(e: unknown, suiteId: string, failedMessage: (reason: string) => string): SfError {
  const wrapped = SfError.wrap(e);
  if (isUnsupported(wrapped)) {
    return new SfError(messages.getMessage('error.notSupported', [wrapped.message]), 'NotSupported', [], 4, wrapped);
  }
  if (/not an? (agent|conversation[- ]level) test suite/i.test(wrapped.message)) {
    return new SfError(
      messages.getMessage('error.suiteNotConversationLevel', [suiteId]),
      'SuiteNotConversationLevel',
      messages.getMessages('error.suiteNotConversationLevel.actions'),
      2,
      wrapped
    );
  }
  if (wrapped.name === 'NOT_FOUND' || SUITE_NOT_FOUND.test(wrapped.message)) {
    return new SfError(
      messages.getMessage('error.suiteNotFound', [suiteId]),
      'SuiteNotFound',
      messages.getMessages('error.suiteNotFound.actions'),
      2,
      wrapped
    );
  }
  return new SfError(failedMessage(wrapped.message), 'OperationFailed', [], 4, wrapped);
}

/**
 * True when the org rejected the request itself, as opposed to a server or network failure. Connect API
 * rejections have a Salesforce error code, such as BAD_REQUEST or FUNCTIONALITY_NOT_ENABLED.
 */
export const isOrgRejection = (e: SfError): boolean =>
  /^[A-Z][A-Z_]+$/.test(e.name) &&
  ![
    'INTERNAL_SERVER_ERROR',
    'UNKNOWN_EXCEPTION',
    'SERVER_UNAVAILABLE',
    'REQUEST_LIMIT_EXCEEDED',
    'INVALID_SESSION_ID',
  ].includes(e.name);

/** The org is on a release without the endpoint. */
export const isUnsupported = (e: SfError): boolean => /requested resource does not exist/i.test(e.message);

/**
 * Asks to confirm a change, unless `--no-prompt` is set. With `--json` and without `--no-prompt`, nobody can
 * answer, so the command fails instead of changing the org unconfirmed. Exit code 1 when not confirmed.
 */
export async function confirmChange(
  command: { jsonEnabled(): boolean; confirm(options: { message: string }): Promise<boolean> },
  noPrompt: boolean,
  message: string
): Promise<void> {
  requirePromptable(command, noPrompt);
  if (noPrompt) {
    return;
  }
  if (!(await command.confirm({ message }))) {
    throw new SfError(messages.getMessage('error.aborted'), 'Aborted', [], 1);
  }
}

/**
 * Exit code 1 with `--json` and without `--no-prompt`, as `confirmChange` would. Call it before any org request,
 * so the command fails fast.
 */
export function requirePromptable(command: { jsonEnabled(): boolean }, noPrompt: boolean): void {
  if (!noPrompt && command.jsonEnabled()) {
    throw new SfError(messages.getMessage('error.promptWithJson'), 'NoPromptRequired', [], 1);
  }
}

/** Escapes a value for a single-quoted SOQL string literal. */
export const escapeSoql = (value: string): string => value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

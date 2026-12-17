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

import { readFile } from 'node:fs/promises';
import YAML from 'yaml';
import { Messages, Org, SfError } from '@salesforce/core';
import {
  type AgentforceStudioTestCaseResult,
  type AgentforceStudioTestResultsResponse,
  type CltRunTarget,
  type CltTestSpec,
  type ConversationTestResultsResponse,
  isCltSpec,
  parseConversationScorerResponse,
  resolveAgent,
  validateCltSpec,
} from '@salesforce/agents';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.ephemeral');

/**
 * Reads a conversation-level test spec from a YAML file and validates it, by default for a run without saving.
 * Exit code 2 when the file can't be read, 1 when it isn't a valid conversation-level spec.
 *
 * @param options.target - What the spec is validated for. Default: `ephemeral`.
 * @param options.agentOptional - Accept a spec without `subjectName` or `project`, such as one that updates a
 * saved suite, which already has its agent.
 */
export async function readConversationSpec(
  specPath: string,
  options: { target?: CltRunTarget; agentOptional?: boolean } = {}
): Promise<CltTestSpec> {
  let content: string;
  try {
    content = await readFile(specPath, 'utf-8');
  } catch (e) {
    throw new SfError(messages.getMessage('error.specFileNotFound', [specPath]), 'SpecFileNotFound', [], 2, e);
  }

  let spec: unknown;
  try {
    spec = YAML.parse(content);
  } catch (e) {
    throw messages.createError('error.invalidSpec', [specPath, SfError.wrap(e).message]);
  }

  if (!isCltSpec(spec)) {
    throw messages.createError('error.specNotConversationLevel', [specPath]);
  }
  try {
    validateCltSpec(spec, { target: options.target ?? 'ephemeral', agentOptional: options.agentOptional });
  } catch (e) {
    throw messages.createError('error.invalidSpec', [specPath, SfError.wrap(e).message]);
  }
  return spec;
}

/**
 * Resolves the published agent a spec names (`subjectName`, optional `subjectVersion`) to IDs.
 * Returns `undefined` for a draft agent (`project`), which the converter sends as-is.
 * `apiVersion` is the command's `--api-version`, so the lookup uses the same version as the run.
 */
export async function resolveConversationAgent(
  org: Org,
  spec: CltTestSpec,
  apiVersion?: string
): Promise<{ agentId: string; agentVersionId: string } | undefined> {
  if (!spec.subjectName) {
    return undefined;
  }

  let agentId: string;
  let versionId: string;
  try {
    ({ agentId, versionId } = await resolveAgent(org, spec.subjectName));
  } catch (e) {
    const wrapped = SfError.wrap(e);
    // resolveAgent reports a missing agent or version with "not found" / "No published version"; anything
    // else (auth, network, API) is an operation failure.
    if (/not found|no published version/i.test(wrapped.message)) {
      throw new SfError(wrapped.message, 'AgentNotFound', [], 2, e);
    }
    throw new SfError(`Failed to look up agent: ${wrapped.message}`, 'AgentLookupFailed', [], 4, e);
  }
  if (!spec.subjectVersion) {
    return { agentId, agentVersionId: versionId };
  }

  let records: Array<{ Id: string }>;
  try {
    ({ records } = await org
      .getConnection(apiVersion)
      .query<{ Id: string }>(
        `SELECT Id FROM BotVersion WHERE BotDefinitionId = '${agentId}' AND DeveloperName = '${escapeSoql(
          spec.subjectVersion
        )}'`
      ));
  } catch (e) {
    throw new SfError(`Failed to look up agent: ${SfError.wrap(e).message}`, 'AgentLookupFailed', [], 4, e);
  }
  if (records.length === 0) {
    throw new SfError(
      messages.getMessage('error.agentVersionNotFound', [spec.subjectVersion, spec.subjectName]),
      'AgentVersionNotFound',
      [],
      2
    );
  }
  return { agentId, agentVersionId: records[0].Id };
}

/**
 * Shapes conversation-level results for the shared test-result formatters (human, JUnit, TAP).
 * Each test case's conversation goal comes from the spec, by `testNumber`.
 */
export function toDisplayResults(
  spec: CltTestSpec,
  results: ConversationTestResultsResponse
): AgentforceStudioTestResultsResponse {
  return {
    status: results.status,
    testCases: results.testCases.map((tc): AgentforceStudioTestCaseResult & { inputs: unknown } => ({
      testNumber: tc.testNumber,
      subjectResponse: tc.subjectResponse ?? '',
      // The formatters read `status` / `reasoning` at the top level; Core may nest them under `content`.
      testScorerResults: (tc.testScorerResults ?? []).map((s) => {
        const outcome = parseConversationScorerResponse(s.scorerResponse);
        return { scorerName: s.scorerName, scorerResponse: outcome ? JSON.stringify(outcome) : s.scorerResponse ?? '' };
      }),
      inputs: [{ name: 'Conversation Goal', value: spec.testCases[tc.testNumber - 1]?.conversationGoal }],
    })),
  };
}

/**
 * True when the run couldn't complete properly: the server reports `Failed` (for example, the agent
 * failed mid-conversation), or a scorer returned `ERROR`. Scorer FAILs are test outcomes, not errors.
 */
export function hasExecutionErrors(results: ConversationTestResultsResponse): boolean {
  return (
    results.status.toLowerCase() === 'failed' ||
    results.testCases.some((tc) =>
      (tc.testScorerResults ?? []).some(
        (s) => parseConversationScorerResponse(s.scorerResponse)?.status?.toUpperCase() === 'ERROR'
      )
    )
  );
}

export const escapeSoql = (value: string): string => value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

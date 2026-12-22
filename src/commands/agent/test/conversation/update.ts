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

import { SfCommand, Flags, toHelpSection } from '@salesforce/sf-plugins-core';
import { EnvironmentVariable, Messages, Org, SfError } from '@salesforce/core';
import {
  ConversationTester,
  diffCltSpecWithSavedSuite,
  type CltSuiteChange,
  type CltSuiteDiff,
  type CltTestSpec,
  type ConversationTestCaseChangeResult,
} from '@salesforce/agents';
import { readConversationSpec } from '../../../../conversationTestRun.js';
import {
  confirmChange,
  findSuiteName,
  getSavedSuite,
  isOrgRejection,
  isUnsupported,
  requirePromptable,
  resolveAgentSelection,
  sameId,
  suiteLabel,
  toSuiteError,
} from '../../../../conversationSuite.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.update');

/** Spec fields that apply when a suite is created. `update` changes only test cases, so it leaves these as saved. */
const SUITE_FIELDS = ['description', 'maxTurns', 'persona', 'evaluationMode', 'simulation'] as const;

/** The expected-value fields that orgs before Core 264.17 don't accept in a PATCH. */
const UNSUPPORTED_FIELD = /Unrecognized field\s+"?(successCriteria|expectedSubagents|expectedActions)/;

export type AgentTestConversationUpdateChange = {
  changeType: 'ADD' | 'UPDATE' | 'DELETE';
  /** For an ADD, the new test case's ID once it's added. */
  testCaseId?: string;
  /** Position in the spec. Undefined for a DELETE. */
  testCaseNumber?: number;
  conversationGoal: string;
  /** For an UPDATE, the fields that changed. */
  fields: string[];
  /** Undefined with --preview. */
  status?: 'SUCCESS' | 'FAILED';
  message?: string;
};

export type AgentTestConversationUpdateResult = {
  suiteId: string;
  preview: boolean;
  /** With --preview, the test cases that would be added, updated, and deleted; otherwise the ones that were. */
  added: number;
  updated: number;
  deleted: number;
  changes: AgentTestConversationUpdateChange[];
};

export default class AgentTestConversationUpdate extends SfCommand<AgentTestConversationUpdateResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': 'The suite was updated, or the changes were previewed.',
    'Failed (1)':
      "The spec is invalid, an `id` doesn't belong to the suite, you didn't confirm, or the org rejected a change.",
    'NotFound (2)': "The spec file or suite wasn't found.",
    'OperationFailed (4)': 'An API or network error occurred.',
  });

  public static readonly flags = {
    'target-org': Flags.requiredOrg(),
    'api-version': Flags.orgApiVersion(),
    'suite-id': Flags.string({
      char: 'i',
      required: true,
      summary: messages.getMessage('flags.suite-id.summary'),
    }),
    // No `exists: true`: readConversationSpec reports a missing file with its own message and exit code 2.
    spec: Flags.file({
      char: 's',
      required: true,
      summary: messages.getMessage('flags.spec.summary'),
    }),
    preview: Flags.boolean({
      summary: messages.getMessage('flags.preview.summary'),
    }),
    'no-prompt': Flags.boolean({
      summary: messages.getMessage('flags.no-prompt.summary'),
    }),
  };

  public async run(): Promise<AgentTestConversationUpdateResult> {
    const { flags } = await this.parse(AgentTestConversationUpdate);
    const org = flags['target-org'];
    const suiteId = flags['suite-id'];
    const spec = await readConversationSpec(flags.spec, { target: 'saved', agentOptional: true });
    if (!flags.preview) {
      requirePromptable(this, flags['no-prompt']);
    }
    const tester = new ConversationTester(org.getConnection(flags['api-version']));

    const saved = await getSavedSuite(tester, suiteId);
    const diff = diffCltSpecWithSavedSuite(spec, saved);
    checkIds(diff, flags.spec, suiteId);
    if (diff.ignoredScorers.length > 0) {
      this.warn(ignoredScorersWarning(diff, flags.spec));
    }
    const suiteName = await this.suiteName(spec, org, tester, suiteId, flags['api-version']);
    const suiteFields = ignoredSuiteFields(spec, suiteId, suiteName);
    if (suiteFields.length > 0) {
      this.warn(messages.getMessage('warn.suiteFieldsIgnored', [flags.spec, suiteFields.join(', ')]));
    }

    const planned = diff.changes.map(toChange);
    const counts = count(planned);
    if (saved.testCases.length > 0 && counts.deleted === saved.testCases.length) {
      this.warn(messages.getMessage('warn.deletesAll', [saved.testCases.length, flags.spec, suiteId]));
    }
    if (planned.length === 0) {
      this.log(messages.getMessage('info.upToDate', [suiteId, flags.spec]));
      return { suiteId, preview: flags.preview ?? false, ...counts, changes: [] };
    }

    const label = suiteLabel(suiteId, suiteName);
    if (flags.preview) {
      this.log(messages.getMessage('info.preview', [label, counts.added, counts.updated, counts.deleted]));
      this.changesTable(planned);
      return { suiteId, preview: true, ...counts, changes: planned };
    }

    await confirmChange(
      this,
      flags['no-prompt'],
      messages.getMessage('prompt.update', [label, counts.added, counts.updated, counts.deleted])
    );

    const results = await this.patch(tester, suiteId, diff.changes);
    const changes = planned.map((change, idx) => withResult(change, results[idx]));
    const done = count(changes.filter((change) => change.status === 'SUCCESS'));
    const failed = changes.filter((change) => change.status !== 'SUCCESS');

    this.log(messages.getMessage('info.updated', [label, done.added, done.updated, done.deleted]));
    if (done.added > 0) {
      // The spec doesn't have the new test cases' ids, so running it again would add them again.
      this.log(messages.getMessage('info.retrieveAfterAdd', [retrieveCommand(suiteId, flags.spec, spec)]));
      const dropped = fieldsRetrieveDrops(spec);
      if (dropped.length > 0) {
        this.log(messages.getMessage('info.retrieveAfterAdd.dropsFields', [dropped.join(', ')]));
      }
    }
    if (failed.length > 0) {
      this.warn(messages.getMessage('warn.changesFailed', [failed.length]));
      this.changesTable(failed, true);
      process.exitCode = 1;
    }
    return { suiteId, preview: false, ...done, changes };
  }

  /**
   * The suite's name, when the spec names its agent. Best effort: messages show the suite ID without it, so a
   * failed lookup doesn't stop the update.
   */
  private async suiteName(
    spec: CltTestSpec,
    org: Org,
    tester: ConversationTester,
    suiteId: string,
    apiVersion?: string
  ): Promise<string | undefined> {
    if (!spec.project?.projectId && !spec.subjectName) {
      return undefined;
    }
    try {
      const { agentId } = await resolveAgentSelection(
        org,
        { apiName: spec.subjectName, projectId: spec.project?.projectId },
        apiVersion
      );
      return await findSuiteName(tester, agentId, suiteId);
    } catch (e) {
      this.debug('Failed to look up the suite name: %s', SfError.wrap(e).message);
      return undefined;
    }
  }

  private async patch(
    tester: ConversationTester,
    suiteId: string,
    changes: CltSuiteChange[]
  ): Promise<ConversationTestCaseChangeResult[]> {
    this.spinner.start(messages.getMessage('progress.update', [changes.length]));
    try {
      const { results } = await tester.patchTestCases(
        suiteId,
        changes.map((change) => change.change)
      );
      this.spinner.stop();
      return results;
    } catch (e) {
      this.spinner.stop('failed');
      const wrapped = SfError.wrap(e);
      const unsupported = UNSUPPORTED_FIELD.exec(wrapped.message);
      if (unsupported) {
        throw new SfError(
          messages.getMessage('error.expectedValuesNotSupported', [unsupported[1]]),
          'ExpectedValuesNotSupported',
          messages.getMessages('error.expectedValuesNotSupported.actions'),
          1,
          wrapped
        );
      }
      // The suite was just read, so a rejection here is about the changes, even when its message says "not found" or
      // "does not belong to". Core rejects the whole request with one 400 that lists every bad change; show it as is.
      if (isOrgRejection(wrapped) && !isUnsupported(wrapped)) {
        throw new SfError(messages.getMessage('error.rejected', [wrapped.message]), 'UpdateRejected', [], 1, wrapped);
      }
      // A server or network failure, or an org without the endpoint.
      throw toSuiteError(wrapped, suiteId, (reason) => messages.getMessage('error.updateFailed', [reason]));
    }
  }

  private changesTable(changes: AgentTestConversationUpdateChange[], withMessages = false): void {
    this.table({
      data: changes.map((change) => ({
        change: changeLabel[change.changeType],
        testCase: change.testCaseNumber ?? '',
        id: change.testCaseId ?? '',
        conversationGoal: change.conversationGoal,
        fields: change.fields.join(', '),
        message: change.message ?? '',
      })),
      columns: [
        { key: 'change', name: 'Change' },
        { key: 'testCase', name: 'Test Case' },
        { key: 'id', name: 'Id' },
        { key: 'conversationGoal', name: 'Conversation Goal' },
        ...(withMessages
          ? [{ key: 'message' as const, name: 'Message' }]
          : [{ key: 'fields' as const, name: 'Fields' }]),
      ],
    });
  }
}

/** Lists the scorer changes the spec makes that can't be applied per test case. */
const ignoredScorersWarning = (diff: CltSuiteDiff, specPath: string): string =>
  messages.getMessage('warn.scorersIgnored', [
    specPath,
    diff.ignoredScorers
      .map(({ testCaseNumber, name, reason }) =>
        messages.getMessage(`warn.scorersIgnored.${reason}`, [testCaseNumber, name])
      )
      .join('\n'),
  ]);

/**
 * The suite-level fields the spec sets, which `update` doesn't change. `name` counts only when it differs from the
 * saved suite's known name; a spec retrieved without the suite's name has the suite ID as its name.
 */
const ignoredSuiteFields = (spec: CltTestSpec, suiteId: string, suiteName: string | undefined): string[] => [
  ...(suiteName !== undefined && spec.name !== suiteName && spec.name !== suiteId ? ['name'] : []),
  ...SUITE_FIELDS.filter((field) => spec[field] !== undefined),
];

/**
 * The `retrieve` command that writes the suite back to this spec file, with the spec's agent so the retrieved spec
 * keeps its name and `subjectName`.
 */
const retrieveCommand = (suiteId: string, specPath: string, spec: CltTestSpec): string => {
  const agent = spec.subjectName
    ? ` --api-name ${shellArg(spec.subjectName)}`
    : spec.project?.projectId
    ? ` --project-id ${shellArg(spec.project.projectId)}`
    : '';
  return `agent test conversation retrieve --suite-id ${suiteId}${agent} --output-file ${shellArg(
    specPath
  )} --force-overwrite`;
};

/** Quotes a command-line value that has spaces or quotes in it. */
// Backslashes are left alone so Windows paths stay as they are.
const shellArg = (value: string): string =>
  /[\s"'$`]/.test(value) ? `"${value.replace(/["$`]/g, (char) => `\\${char}`)}"` : value;

/** Spec fields that `retrieve` doesn't write, so overwriting the spec with it loses them. */
const fieldsRetrieveDrops = (spec: CltTestSpec): string[] => [
  ...SUITE_FIELDS.filter((field) => spec[field] !== undefined),
  ...(spec.project ? ['project'] : []),
  ...(spec.subjectVersion ? ['subjectVersion'] : []),
];

/** Exit code 1 when a test case's `id` isn't in the suite, or repeats an earlier test case's `id`. */
const checkIds = (diff: CltSuiteDiff, specPath: string, suiteId: string): void => {
  const problems = [
    ...diff.unknownIds.map(({ testCaseNumber, id }) =>
      messages.getMessage('error.unknownId', [testCaseNumber, specPath, id, suiteId])
    ),
    ...diff.duplicateIds.map(({ testCaseNumber, id }) =>
      messages.getMessage('error.duplicateId', [testCaseNumber, specPath, id])
    ),
  ];
  if (problems.length > 0) {
    throw new SfError(problems.join('\n'), 'InvalidTestCaseId', [], 1);
  }
};

const changeLabel = { ADD: 'Add', UPDATE: 'Update', DELETE: 'Delete' } as const;

const toChange = ({
  change,
  testCaseNumber,
  conversationGoal,
  fields,
}: CltSuiteChange): AgentTestConversationUpdateChange => ({
  changeType: change.changeType,
  ...(change.changeType === 'ADD' ? {} : { testCaseId: change.testCaseId }),
  ...(testCaseNumber === undefined ? {} : { testCaseNumber }),
  conversationGoal,
  fields,
});

/**
 * Pairs a change with the result at its position: the org returns one result per change, in request order. A
 * change without a matching result (same change type and, when the result has a test case ID, the same test case)
 * is counted as failed, since the org doesn't say it was made.
 */
const withResult = (
  change: AgentTestConversationUpdateChange,
  result: ConversationTestCaseChangeResult | undefined
): AgentTestConversationUpdateChange => {
  if (!result) {
    return { ...change, status: 'FAILED', message: messages.getMessage('noResult') };
  }
  if (!matches(change, result)) {
    const mismatch = messages.getMessage('resultMismatch');
    return { ...change, status: 'FAILED', message: result.message ? `${mismatch} ${result.message}` : mismatch };
  }
  return {
    ...change,
    ...(result.testCaseId && !change.testCaseId ? { testCaseId: result.testCaseId } : {}),
    status: result.status === 'SUCCESS' ? 'SUCCESS' : 'FAILED',
    ...(result.message ? { message: result.message } : {}),
  };
};

const matches = (change: AgentTestConversationUpdateChange, result: ConversationTestCaseChangeResult): boolean =>
  result.changeType === change.changeType &&
  // The library types a result's testCaseId as optional, so a result without one isn't a mismatch.
  (change.testCaseId === undefined || result.testCaseId === undefined || sameId(result.testCaseId, change.testCaseId));

const count = (
  changes: AgentTestConversationUpdateChange[]
): Pick<AgentTestConversationUpdateResult, 'added' | 'updated' | 'deleted'> => ({
  added: changes.filter((change) => change.changeType === 'ADD').length,
  updated: changes.filter((change) => change.changeType === 'UPDATE').length,
  deleted: changes.filter((change) => change.changeType === 'DELETE').length,
});

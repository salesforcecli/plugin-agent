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
import { EnvironmentVariable, Messages, SfError } from '@salesforce/core';
import { ConversationTester, type RunHistoryItem } from '@salesforce/agents';
import { resolveAgentSelection, sameId } from '../../../../conversationSuite.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.history');

/** A run from the org, with its suite's name when the agent's suite list has it. */
export type AgentTestConversationHistoryRun = RunHistoryItem & { testSuiteName?: string };
export type AgentTestConversationHistoryResult = { runs: AgentTestConversationHistoryRun[] };

export default class AgentTestConversationHistory extends SfCommand<AgentTestConversationHistoryResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': 'The runs were listed. An agent with no runs returns an empty list.',
    'NotFound (2)': "The agent or agent version wasn't found.",
    'OperationFailed (4)': 'An API or network error occurred.',
  });

  public static readonly flags = {
    'target-org': Flags.requiredOrg(),
    'api-version': Flags.orgApiVersion(),
    'api-name': Flags.string({
      char: 'n',
      summary: messages.getMessage('flags.api-name.summary'),
      exactlyOne: ['api-name', 'project-id'],
    }),
    version: Flags.string({
      summary: messages.getMessage('flags.version.summary'),
      dependsOn: ['api-name'],
    }),
    'project-id': Flags.string({
      summary: messages.getMessage('flags.project-id.summary'),
      exactlyOne: ['api-name', 'project-id'],
    }),
    'suite-id': Flags.string({
      char: 'i',
      summary: messages.getMessage('flags.suite-id.summary'),
    }),
    limit: Flags.integer({
      summary: messages.getMessage('flags.limit.summary'),
      min: 1,
      max: 20,
      default: 20,
    }),
  };

  public async run(): Promise<AgentTestConversationHistoryResult> {
    const { flags } = await this.parse(AgentTestConversationHistory);
    const org = flags['target-org'];
    const { agentId, agentVersionId } = await resolveAgentSelection(
      org,
      { apiName: flags['api-name'], version: flags.version, projectId: flags['project-id'] },
      flags['api-version']
    );
    const tester = new ConversationTester(org.getConnection(flags['api-version']));

    let runs: RunHistoryItem[];
    try {
      ({ runs } = await tester.getRunHistory({
        agentId,
        agentVersionId,
        testSuiteId: flags['suite-id'],
        limit: flags.limit,
      }));
    } catch (e) {
      const wrapped = SfError.wrap(e);
      // Orgs before the 264 patch require agentVersionId and don't filter by suite.
      if (wrapped.message.includes('agentVersionId') && !agentVersionId) {
        throw new SfError(
          messages.getMessage('error.versionRequired', [wrapped.message]),
          'VersionRequired',
          messages.getMessages('error.versionRequired.actions'),
          4,
          wrapped
        );
      }
      throw new SfError(messages.getMessage('error.historyFailed', [wrapped.message]), 'HistoryFailed', [], 4, wrapped);
    }

    const names = await this.suiteNames(tester, agentId, runs);
    const result = runs.map((run): AgentTestConversationHistoryRun => {
      const testSuiteName = run.testSuiteId ? names.get(run.testSuiteId.substring(0, 15)) : undefined;
      return testSuiteName ? { ...run, testSuiteName } : run;
    });

    if (result.length === 0) {
      this.log(messages.getMessage('info.noRuns'));
      return { runs: result };
    }
    this.table({
      data: result.map((run) => ({
        runId: run.runId,
        suite: run.testSuiteName ?? run.testSuiteId ?? '',
        version: run.versionNumber ?? '',
        startTime: run.startTime ?? '',
        endTime: run.endTime ?? '',
        createdByName: run.createdByName ?? '',
        status: run.status,
        taskResolution: percent(run.summary?.taskResolutionPassPercent),
        overall: percent(run.summary?.overallPassPercent),
      })),
      columns: [
        { key: 'runId', name: 'Run Id' },
        { key: 'suite', name: 'Suite' },
        { key: 'version', name: 'Version' },
        { key: 'startTime', name: 'Start Time' },
        { key: 'endTime', name: 'End Time' },
        { key: 'createdByName', name: 'Started By' },
        { key: 'status', name: 'Status' },
        { key: 'taskResolution', name: 'Task Resolution' },
        { key: 'overall', name: 'All Scorers' },
      ],
    });
    return { runs: result };
  }

  /** Suite names by 15-character ID. Without them the table shows IDs, so a failure is only logged. */
  private async suiteNames(
    tester: ConversationTester,
    agentId: string,
    runs: RunHistoryItem[]
  ): Promise<Map<string, string>> {
    if (!runs.some((run) => run.testSuiteId)) {
      return new Map();
    }
    try {
      const suites = await tester.listTestSuites(agentId);
      return new Map(
        suites
          .filter((suite) => runs.some((run) => run.testSuiteId && sameId(run.testSuiteId, suite.testSuiteId)))
          .map((suite) => [suite.testSuiteId.substring(0, 15), suite.name])
      );
    } catch (e) {
      this.debug('Failed to list test suites for their names: %s', SfError.wrap(e).message);
      return new Map();
    }
  }
}

const percent = (value: number | undefined): string => (value === undefined ? '' : `${value}%`);

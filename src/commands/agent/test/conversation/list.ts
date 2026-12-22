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
import { ConversationTester, type AiTestSuiteSummary } from '@salesforce/agents';
import { resolveAgentSelection } from '../../../../conversationSuite.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.list');

export type AgentTestConversationListResult = AiTestSuiteSummary[];

export default class AgentTestConversationList extends SfCommand<AgentTestConversationListResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': 'The suites were listed. An agent with no suites returns an empty list.',
    'NotFound (2)': "The agent wasn't found.",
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
    'project-id': Flags.string({
      summary: messages.getMessage('flags.project-id.summary'),
      exactlyOne: ['api-name', 'project-id'],
    }),
  };

  public async run(): Promise<AgentTestConversationListResult> {
    const { flags } = await this.parse(AgentTestConversationList);
    const org = flags['target-org'];
    const { agentId } = await resolveAgentSelection(
      org,
      { apiName: flags['api-name'], projectId: flags['project-id'] },
      flags['api-version']
    );

    let suites: AiTestSuiteSummary[];
    try {
      suites = await new ConversationTester(org.getConnection(flags['api-version'])).listTestSuites(agentId);
    } catch (e) {
      const wrapped = SfError.wrap(e);
      throw new SfError(messages.getMessage('error.listFailed', [wrapped.message]), 'ListFailed', [], 4, wrapped);
    }

    if (suites.length === 0) {
      this.log(messages.getMessage('info.noSuites', [flags['api-name'] ?? flags['project-id']]));
      return suites;
    }
    this.table({
      data: suites,
      columns: [
        { key: 'name', name: 'Name' },
        { key: 'testSuiteId', name: 'Id' },
        { key: 'createdDate', name: 'Created Date' },
      ],
      sort: { name: 'asc' },
    });
    return suites;
  }
}

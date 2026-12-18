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
import { ConversationTester } from '@salesforce/agents';
import { confirmChange, getSavedSuite, requirePromptable, suiteLabel } from '../../../../conversationSuite.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.delete');

export type AgentTestConversationDeleteResult = { suiteId: string; deleted: boolean };

export default class AgentTestConversationDelete extends SfCommand<AgentTestConversationDeleteResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': 'The suite was deleted.',
    'Failed (1)': "You didn't confirm deleting the suite.",
    'NotFound (2)': "The suite wasn't found, or isn't a conversation-level test suite.",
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
    'no-prompt': Flags.boolean({
      summary: messages.getMessage('flags.no-prompt.summary'),
    }),
  };

  public async run(): Promise<AgentTestConversationDeleteResult> {
    const { flags } = await this.parse(AgentTestConversationDelete);
    const suiteId = flags['suite-id'];
    requirePromptable(this, flags['no-prompt']);
    const tester = new ConversationTester(flags['target-org'].getConnection(flags['api-version']));

    // The delete endpoint takes any test suite. Getting its test cases first checks that the suite exists and is
    // conversation-level, so a turn-level suite isn't deleted by mistake.
    await getSavedSuite(tester, suiteId);
    await confirmChange(this, flags['no-prompt'], messages.getMessage('prompt.delete', [suiteLabel(suiteId)]));

    let response;
    try {
      response = await tester.deleteTestSuite(suiteId);
    } catch (e) {
      const wrapped = SfError.wrap(e);
      throw new SfError(messages.getMessage('error.deleteFailed', [wrapped.message]), 'DeleteFailed', [], 4, wrapped);
    }
    if (response?.status && /fail|error/i.test(response.status)) {
      throw new SfError(
        messages.getMessage('error.deleteFailed', [response.statusMessage ?? response.status]),
        'DeleteFailed',
        [],
        4
      );
    }

    this.log(messages.getMessage('info.deleted', [suiteLabel(suiteId)]));
    return { suiteId, deleted: true };
  }
}

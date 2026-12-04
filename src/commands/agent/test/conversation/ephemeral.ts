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

import { basename, extname } from 'node:path';
import { SfCommand, Flags, toHelpSection } from '@salesforce/sf-plugins-core';
import { EnvironmentVariable, Messages, SfError } from '@salesforce/core';
import { ConversationTester, cltSpecToEphemeralInput, type ConversationTestResultsResponse } from '@salesforce/agents';
import { resultFormatFlag, testOutputDirFlag } from '../../../../flags.js';
import { handleTestResults } from '../../../../handleTestResults.js';
import {
  hasExecutionErrors,
  readConversationSpec,
  resolveConversationAgent,
  toDisplayResults,
} from '../../../../conversationTestRun.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.ephemeral');

/** The `conversation-tests/ephemeral-run` response: `status` is `Completed` or `Failed`. */
export type AgentTestConversationEphemeralResult = ConversationTestResultsResponse;

export default class AgentTestConversationEphemeral extends SfCommand<AgentTestConversationEphemeralResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': "The tests ran. Failed scorers are test results, not errors, so they don't change the exit code.",
    'Failed (1)':
      "The spec is invalid or was rejected by the org, the run failed, or a scorer couldn't grade a conversation.",
    'NotFound (2)': "The spec file, agent, or agent version wasn't found.",
    'OperationFailed (4)': "The run couldn't be started because of an API or network error.",
  });

  public static readonly flags = {
    'target-org': Flags.requiredOrg(),
    'api-version': Flags.orgApiVersion(),
    // No `exists: true`: readConversationSpec reports a missing file with its own message and exit code 2.
    spec: Flags.file({
      char: 's',
      required: true,
      summary: messages.getMessage('flags.spec.summary'),
      description: messages.getMessage('flags.spec.description'),
    }),
    'result-format': resultFormatFlag(),
    'output-dir': testOutputDirFlag(),
  };

  public async run(): Promise<AgentTestConversationEphemeralResult> {
    const { flags } = await this.parse(AgentTestConversationEphemeral);
    const spec = await readConversationSpec(flags.spec);
    const org = flags['target-org'];
    const agent = await resolveConversationAgent(org, spec, flags['api-version']);

    this.spinner.start(messages.getMessage('progress.run', [spec.name, spec.testCases.length]));
    let results;
    try {
      results = await new ConversationTester(org.getConnection(flags['api-version'])).runEphemeral(
        cltSpecToEphemeralInput(spec, agent)
      );
    } catch (e) {
      this.spinner.stop('failed');
      const wrapped = SfError.wrap(e);
      if (wrapped.name === 'ConversationTestRejectedError') {
        throw new SfError(wrapped.message, 'ConversationTestRejected', wrapped.actions, 1, wrapped);
      }
      throw new SfError(`Failed to run test: ${wrapped.message}`, 'TestRunFailed', [wrapped.message], 4, wrapped);
    }
    this.spinner.stop();

    await handleTestResults({
      // The spec's `name` is free-form; the file name keeps result files inside --output-dir.
      id: basename(flags.spec, extname(flags.spec)),
      format: flags['result-format'],
      results: toDisplayResults(spec, results),
      jsonEnabled: this.jsonEnabled(),
      outputDir: flags['output-dir'],
    });

    // Execution errors set exit code 1; scorer FAILs are test results and don't.
    if (hasExecutionErrors(results)) {
      process.exitCode = 1;
    }
    return results;
  }
}

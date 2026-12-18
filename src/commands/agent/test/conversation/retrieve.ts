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

import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import YAML from 'yaml';
import { SfCommand, Flags, toHelpSection } from '@salesforce/sf-plugins-core';
import { EnvironmentVariable, Messages, SfError } from '@salesforce/core';
import { ConversationTester, savedSuiteToCltSpec, type CltTestSpec } from '@salesforce/agents';
import { findSuiteName, getSavedSuite, resolveAgentSelection } from '../../../../conversationSuite.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@salesforce/plugin-agent', 'agent.test.conversation.retrieve');

export type AgentTestConversationRetrieveResult = {
  suiteId: string;
  /** The spec file that was written. */
  path: string;
  spec: CltTestSpec;
};

export default class AgentTestConversationRetrieve extends SfCommand<AgentTestConversationRetrieveResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly envVariablesSection = toHelpSection(
    'ENVIRONMENT VARIABLES',
    EnvironmentVariable.SF_TARGET_ORG
  );

  public static readonly errorCodes = toHelpSection('ERROR CODES', {
    'Succeeded (0)': 'The spec file was written.',
    'Failed (1)': "The spec file exists and you didn't confirm overwriting it.",
    'NotFound (2)': "The suite or agent wasn't found, or the suite isn't one of the agent's conversation-level suites.",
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
    'api-name': Flags.string({
      char: 'n',
      summary: messages.getMessage('flags.api-name.summary'),
      description: messages.getMessage('flags.api-name.description'),
      exclusive: ['project-id'],
    }),
    'project-id': Flags.string({
      summary: messages.getMessage('flags.project-id.summary'),
      description: messages.getMessage('flags.project-id.description'),
      exclusive: ['api-name'],
    }),
    'output-file': Flags.file({
      char: 'f',
      summary: messages.getMessage('flags.output-file.summary'),
    }),
    'force-overwrite': Flags.boolean({
      summary: messages.getMessage('flags.force-overwrite.summary'),
    }),
  };

  public async run(): Promise<AgentTestConversationRetrieveResult> {
    const { flags } = await this.parse(AgentTestConversationRetrieve);
    const org = flags['target-org'];
    const suiteId = flags['suite-id'];
    const tester = new ConversationTester(org.getConnection(flags['api-version']));

    const saved = await getSavedSuite(tester, suiteId);
    const projectId = flags['project-id'];
    const agent = flags['api-name'] ?? projectId;
    let name: string | undefined;
    if (agent) {
      const { agentId } = await resolveAgentSelection(
        org,
        { apiName: flags['api-name'], projectId },
        flags['api-version']
      );
      name = await findSuiteName(tester, agentId, suiteId);
      if (name === undefined) {
        throw new SfError(
          messages.getMessage('error.suiteNotForAgent', [suiteId, agent]),
          'SuiteNotForAgent',
          messages.getMessages('error.suiteNotForAgent.actions'),
          2
        );
      }
    }
    const spec = savedSuiteToCltSpec(saved, { name, subjectName: flags['api-name'] });
    // A draft agent's spec needs `project:` with both IDs. The version ID can't be looked up from the project ID,
    // so the spec gets a comment saying what to add, rather than an incomplete `project:` that wouldn't validate.
    const agentHint = spec.subjectName
      ? undefined
      : projectId
      ? messages.getMessage('comment.addProject', [projectId])
      : messages.getMessage('comment.addSubjectName');

    const path = flags['output-file'] ?? join('specs', `${fileSafe(name ?? suiteId)}-conversation.yaml`);
    if (existsSync(path) && !flags['force-overwrite']) {
      if (this.jsonEnabled()) {
        throw new SfError(
          messages.getMessage('error.fileExists', [path]),
          'FileExists',
          messages.getMessages('error.fileExists.actions'),
          1
        );
      }
      if (!(await this.confirm({ message: messages.getMessage('prompt.overwrite', [path]) }))) {
        throw new SfError(messages.getMessage('error.notOverwritten', [path]), 'Aborted', [], 1);
      }
    }

    const doc = new YAML.Document(spec);
    doc.commentBefore = [...(agentHint ? [agentHint] : []), messages.getMessage('comment.ids')]
      .map((line) => ` ${line}`)
      .join('\n');
    await mkdir(dirname(path), { recursive: true });
    // lineWidth 0 keeps long values on one line, so they read back exactly as the org has them.
    await writeFile(path, doc.toString({ lineWidth: 0 }), 'utf-8');

    this.log(messages.getMessage('info.written', [spec.testCases.length, path]));
    if (!spec.subjectName) {
      this.log(
        messages.getMessage(projectId ? 'info.addProject' : 'info.addSubjectName', projectId ? [projectId] : [])
      );
    }
    return { suiteId, path, spec };
  }
}

/** Replaces characters that don't belong in a file name, such as spaces and slashes in a suite name. */
const fileSafe = (value: string): string => value.replace(/[^\w.-]+/g, '_');

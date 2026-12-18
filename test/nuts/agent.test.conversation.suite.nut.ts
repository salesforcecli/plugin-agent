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

import { join } from 'node:path';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { expect } from 'chai';
import YAML from 'yaml';
import { execCmd } from '@salesforce/cli-plugins-testkit';
import type { CltTestSpec } from '@salesforce/agents';
import type { AgentTestConversationRetrieveResult } from '../../src/commands/agent/test/conversation/retrieve.js';
import type { AgentTestConversationUpdateResult } from '../../src/commands/agent/test/conversation/update.js';

/* eslint-disable no-console */

// agent test conversation NUTs: an expected value round trip on a saved conversation-level test suite
// (retrieve → update → retrieve). No command creates a saved suite yet, so these use an existing one, and put
// the suite back the way it was afterward. The org must be on Core 264.17 or later, which reads and writes
// expected values.
//
// Usage:
//   TARGET_ORG=myorg CLT_SUITE_ID=1wbXXXXXXXXXXXXXXX yarn test:nuts --grep "agent test conversation suite"

const targetOrg = process.env.TARGET_ORG ?? process.env.TESTKIT_ORG_USERNAME;
const suiteId = process.env.CLT_SUITE_ID;

const EXPECTED_ACTIONS = '["Cancel_Order"]';

const expectedActions = (spec: CltTestSpec): string | undefined =>
  spec.testCases[0].scorers?.find((scorer) => scorer.name === 'action_sequence_match')?.expected;

/** The spec with the first test case's Action Assertion expecting `expected`. */
const withExpectedActions = (spec: CltTestSpec, expected: string): CltTestSpec => {
  const [first, ...rest] = spec.testCases;
  const scorers = (first.scorers ?? []).filter((scorer) => scorer.name !== 'action_sequence_match');
  return {
    ...spec,
    testCases: [{ ...first, scorers: [...scorers, { name: 'action_sequence_match', expected }] }, ...rest],
  };
};

describe('agent test conversation suite NUTs', function () {
  this.timeout(10 * 60 * 1000);

  let tmpDir: string;
  let original: string | undefined;

  const retrieve = (file: string): AgentTestConversationRetrieveResult =>
    execCmd<AgentTestConversationRetrieveResult>(
      `agent test conversation retrieve --suite-id ${suiteId!} --output-file ${file} --force-overwrite --target-org ${targetOrg!} --json`,
      { ensureExitCode: 0 }
    ).jsonOutput!.result;

  const update = (spec: CltTestSpec, file: string): AgentTestConversationUpdateResult => {
    writeFileSync(file, YAML.stringify(spec, { lineWidth: 0 }), 'utf-8');
    return execCmd<AgentTestConversationUpdateResult>(
      `agent test conversation update --suite-id ${suiteId!} --spec ${file} --no-prompt --target-org ${targetOrg!} --json`,
      { ensureExitCode: 0 }
    ).jsonOutput!.result;
  };

  before(function skipIfNotConfigured() {
    if (!targetOrg || !suiteId) {
      console.log('Skipping agent test conversation suite NUTs: set TARGET_ORG and CLT_SUITE_ID env vars');
      this.skip();
    }
    tmpDir = mkdtempSync(join(tmpdir(), 'clt-suite-nut-'));
  });

  after(() => {
    if (original) {
      // Put back the spec as it was first retrieved.
      execCmd(
        `agent test conversation update --suite-id ${suiteId!} --spec ${original} --no-prompt --target-org ${targetOrg!} --json`
      );
    }
    if (tmpDir) rmSync(tmpDir, { recursive: true, force: true });
  });

  it('round-trips an Action Assertion expected value byte for byte', () => {
    original = join(tmpDir, 'original.yaml');
    const { spec } = retrieve(original);
    expect(spec.testCases, 'CLT_SUITE_ID must have at least one test case').to.not.be.empty;

    // Make sure the PATCH below is an UPDATE of expectedActions, whatever the suite had.
    if (expectedActions(spec) === EXPECTED_ACTIONS) {
      update(withExpectedActions(spec, '["Cancel_Order","Issue_Refund"]'), join(tmpDir, 'step.yaml'));
    }

    const result = update(withExpectedActions(spec, EXPECTED_ACTIONS), join(tmpDir, 'update.yaml'));
    expect(result.changes).to.have.length(1);
    expect(result.changes[0]).to.deep.include({
      changeType: 'UPDATE',
      testCaseId: spec.testCases[0].id,
      fields: ['scorers.action_sequence_match'],
      status: 'SUCCESS',
    });

    const retrievedFile = join(tmpDir, 'retrieved.yaml');
    const retrieved = retrieve(retrievedFile).spec;
    expect(expectedActions(retrieved)).to.equal(EXPECTED_ACTIONS);
    expect(readFileSync(retrievedFile, 'utf-8')).to.include(`expected: '${EXPECTED_ACTIONS}'\n`);
    // Everything else reads back as written, so the retrieved spec has nothing to change.
    expect(update(retrieved, join(tmpDir, 'again.yaml'))).to.include({ added: 0, updated: 0, deleted: 0 });
  });
});

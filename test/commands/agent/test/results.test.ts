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

import { rejects, strictEqual } from 'node:assert/strict';
import { AgentforceStudioTester, AgentTester } from '@salesforce/agents';
import { SfError } from '@salesforce/core';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import AgentTestResults from '../../../../src/commands/agent/test/results.js';

describe('agent test results', () => {
  const $$ = new TestContext();
  let org: MockTestOrgData;

  beforeEach(async () => {
    org = new MockTestOrgData();
    await $$.stubAuths(org);
  });

  for (const [prefix, runner] of [
    ['3A2', AgentforceStudioTester],
    ['4KB', AgentTester],
  ] as const) {
    const jobId = prefix + 'fake0000003F4AQ';
    const run = () => AgentTestResults.run(['--target-org', org.username, '--job-id', jobId]);

    it(`reports an invalid session as a retrieval failure for ${prefix}`, async () => {
      const error = new Error('Session expired or invalid');
      error.name = 'INVALID_SESSION_ID';
      $$.SANDBOX.stub(runner.prototype, 'results').rejects(error);

      await rejects(run(), (failure: SfError) => {
        strictEqual(failure.name, 'ResultsRetrievalFailed');
        strictEqual(failure.exitCode, 4);
        strictEqual(failure.message, 'Failed to retrieve results: Session expired or invalid');
        strictEqual(failure.cause instanceof Error && failure.cause.name, error.name);
        return true;
      });
    });

    for (const message of ['Job not found', 'Invalid job ID']) {
      it(`reports "${message}" as a job error for ${prefix}`, async () => {
        $$.SANDBOX.stub(runner.prototype, 'results').rejects(new Error(message));

        await rejects(run(), { name: 'JobNotFound', exitCode: 2 });
      });
    }
  }
});

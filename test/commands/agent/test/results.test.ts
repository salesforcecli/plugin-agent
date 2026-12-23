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

/* eslint-disable @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-explicit-any */

import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';
import { stubSfCommandUx } from '@salesforce/sf-plugins-core';
import { TestContext, MockTestOrgData } from '@salesforce/core/testSetup';

describe('agent test results', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let resultsStub: sinon.SinonStub;
  let AgentTestResults: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    stubSfCommandUx($$.SANDBOX);
    resultsStub = $$.SANDBOX.stub();

    const mod = await esmock('../../../../src/commands/agent/test/results.js', {
      '../../../../src/testRunnerFactory.js': {
        createTestRunner: async () => ({ runner: { results: resultsStub }, type: 'agentforce-studio' }),
      },
    });
    AgentTestResults = mod.default;
  });

  afterEach(() => {
    $$.restore();
  });

  const run = (): Promise<any> =>
    AgentTestResults.run(['--job-id', '3A2fake0000003F4AQ', '--target-org', testOrg.username]);

  const expectError = async (promise: Promise<unknown>): Promise<any> => {
    try {
      await promise;
    } catch (e) {
      return e;
    }
    expect.fail('expected the command to throw');
  };

  it('reports an expired session as ResultsRetrievalFailed (exit 4), not JobNotFound', async () => {
    // Same shape as jsforce's HttpApiError for an expired or revoked access token.
    resultsStub.rejects(Object.assign(new Error('Session expired or invalid'), { name: 'INVALID_SESSION_ID' }));
    const err = await expectError(run());
    expect(err).to.include({ name: 'ResultsRetrievalFailed', exitCode: 4 });
    expect(err.message).to.include('Session expired or invalid');
  });

  it('reports an expired session carried in `code` as ResultsRetrievalFailed (exit 4)', async () => {
    resultsStub.rejects(Object.assign(new Error('Session expired or invalid'), { code: 'INVALID_SESSION_ID' }));
    expect(await expectError(run())).to.include({ name: 'ResultsRetrievalFailed', exitCode: 4 });
  });

  it('reports an invalid auth header as ResultsRetrievalFailed (exit 4), not JobNotFound', async () => {
    resultsStub.rejects(Object.assign(new Error('Invalid authorization header'), { name: 'INVALID_AUTH_HEADER' }));
    expect(await expectError(run())).to.include({ name: 'ResultsRetrievalFailed', exitCode: 4 });
  });

  it('reports a job that is not found as JobNotFound (exit 2)', async () => {
    resultsStub.rejects(new Error('Job not found'));
    expect(await expectError(run())).to.include({ name: 'JobNotFound', exitCode: 2 });
  });

  it('reports an invalid job ID as JobNotFound (exit 2)', async () => {
    resultsStub.rejects(new Error('Invalid job ID'));
    expect(await expectError(run())).to.include({ name: 'JobNotFound', exitCode: 2 });
  });

  it('reports other API failures as ResultsRetrievalFailed (exit 4)', async () => {
    resultsStub.rejects(new Error('socket hang up'));
    expect(await expectError(run())).to.include({ name: 'ResultsRetrievalFailed', exitCode: 4 });
  });
});

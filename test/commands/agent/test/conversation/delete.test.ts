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
import { SfCommand, stubSfCommandUx } from '@salesforce/sf-plugins-core';
import { TestContext, MockTestOrgData } from '@salesforce/core/testSetup';

describe('agent test conversation delete', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let uxStubs: ReturnType<typeof stubSfCommandUx>;
  let confirmStub: sinon.SinonStub;
  let getTestCasesStub: sinon.SinonStub;
  let deleteTestSuiteStub: sinon.SinonStub;
  let AgentTestConversationDelete: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    uxStubs = stubSfCommandUx($$.SANDBOX);
    confirmStub = $$.SANDBOX.stub(SfCommand.prototype, 'confirm').resolves(true);
    getTestCasesStub = $$.SANDBOX.stub().resolves({ testSuiteId: '1wbA', testCases: [] });
    deleteTestSuiteStub = $$.SANDBOX.stub().resolves({ status: 'SUCCESS' });

    const mod = await esmock('../../../../../src/commands/agent/test/conversation/delete.js', {
      '@salesforce/agents': {
        ConversationTester: class {
          public getTestCases = getTestCasesStub;
          public deleteTestSuite = deleteTestSuiteStub;
        },
      },
    });
    AgentTestConversationDelete = mod.default;
  });

  afterEach(() => {
    $$.restore();
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<any> =>
    AgentTestConversationDelete.run(['--suite-id', '1wbA', ...args, '--target-org', testOrg.username]);

  const expectError = async (promise: Promise<unknown>): Promise<any> => {
    try {
      await promise;
    } catch (e) {
      return e;
    }
    expect.fail('expected the command to throw');
  };

  it('checks the suite, asks, then deletes it', async () => {
    expect(await run()).to.deep.equal({ suiteId: '1wbA', deleted: true });
    expect(getTestCasesStub.calledBefore(confirmStub)).to.be.true;
    expect(confirmStub.firstCall.args[0].message).to.include('1wbA');
    expect(deleteTestSuiteStub.calledOnceWith('1wbA')).to.be.true;
    expect(uxStubs.log.called).to.be.true;
  });

  it('deletes without asking with --no-prompt', async () => {
    await run('--no-prompt', '--json');
    expect(confirmStub.called).to.be.false;
    expect(deleteTestSuiteStub.calledOnce).to.be.true;
  });

  it("doesn't delete when not confirmed (exit 1)", async () => {
    confirmStub.resolves(false);
    const err = await expectError(run());
    expect(err).to.include({ name: 'Aborted', exitCode: 1 });
    expect(deleteTestSuiteStub.called).to.be.false;
  });

  it('requires --no-prompt with --json (exit 1), before calling the org', async () => {
    const err = await expectError(run('--json'));
    expect(err).to.include({ name: 'NoPromptRequired', exitCode: 1 });
    expect(getTestCasesStub.called).to.be.false;
    expect(deleteTestSuiteStub.called).to.be.false;
  });

  it("doesn't delete a suite that isn't conversation-level (exit 2)", async () => {
    getTestCasesStub.rejects(
      Object.assign(new Error('Test suite 1wbA is not a conversation-level test suite'), { name: 'BAD_REQUEST' })
    );
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'SuiteNotConversationLevel', exitCode: 2 });
    expect(deleteTestSuiteStub.called).to.be.false;
  });

  it('reports a failed delete as DeleteFailed (exit 4)', async () => {
    deleteTestSuiteStub.rejects(new Error('socket hang up'));
    expect(await expectError(run('--no-prompt'))).to.include({ name: 'DeleteFailed', exitCode: 4 });
  });

  it('reports a failure status as DeleteFailed (exit 4)', async () => {
    deleteTestSuiteStub.resolves({ status: 'FAILED', statusMessage: 'Suite has a run in progress' });
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'DeleteFailed', exitCode: 4 });
    expect(err.message).to.include('Suite has a run in progress');
  });
});

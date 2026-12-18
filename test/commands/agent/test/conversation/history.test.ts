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
import { TestContext, MockTestOrgData } from '@salesforce/core/testSetup';
import { stubSfCommandUx } from '@salesforce/sf-plugins-core';

const RUNS = [
  {
    runId: '4KBA',
    testSuiteId: '1wbRZ0000000001AAA',
    versionNumber: 3,
    status: 'COMPLETED',
    startTime: '2026-12-01T10:00:00.000Z',
    summary: { taskResolutionPassPercent: 50, overallPassPercent: 25 },
  },
  { runId: '4KBB', status: 'IN_PROGRESS' },
];

describe('agent test conversation history', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let uxStubs: ReturnType<typeof stubSfCommandUx>;
  let resolveAgentSelectionStub: sinon.SinonStub;
  let getRunHistoryStub: sinon.SinonStub;
  let listTestSuitesStub: sinon.SinonStub;
  let AgentTestConversationHistory: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    uxStubs = stubSfCommandUx($$.SANDBOX);
    resolveAgentSelectionStub = $$.SANDBOX.stub().resolves({ agentId: '0XxA' });
    getRunHistoryStub = $$.SANDBOX.stub().resolves({ runs: RUNS });
    listTestSuitesStub = $$.SANDBOX.stub().resolves([{ testSuiteId: '1wbRZ0000000001', name: 'Orders' }]);

    const mod = await esmock('../../../../../src/commands/agent/test/conversation/history.js', {
      '@salesforce/agents': {
        ConversationTester: class {
          public getRunHistory = getRunHistoryStub;
          public listTestSuites = listTestSuitesStub;
        },
      },
      '../../../../../src/conversationSuite.js': { resolveAgentSelection: resolveAgentSelectionStub },
    });
    AgentTestConversationHistory = mod.default;
  });

  afterEach(() => {
    $$.restore();
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<any> =>
    AgentTestConversationHistory.run([...args, '--target-org', testOrg.username]);

  const expectError = async (promise: Promise<unknown>): Promise<any> => {
    try {
      await promise;
    } catch (e) {
      return e;
    }
    expect.fail('expected the command to throw');
  };

  it('lists the runs, with suite names, and a default limit of 20', async () => {
    const result = await run('--api-name', 'Order_Agent');

    expect(getRunHistoryStub.firstCall.args[0]).to.deep.equal({
      agentId: '0XxA',
      agentVersionId: undefined,
      testSuiteId: undefined,
      limit: 20,
    });
    expect(result.runs[0]).to.include({ runId: '4KBA', testSuiteName: 'Orders' });
    expect(result.runs[1]).to.not.have.property('testSuiteName');
    const row = uxStubs.table.firstCall.firstArg.data[0];
    expect(row).to.include({ suite: 'Orders', version: 3, taskResolution: '50%', overall: '25%' });
    expect(uxStubs.table.firstCall.firstArg.data[1]).to.include({ suite: '', taskResolution: '' });
  });

  it('passes the version, suite and limit', async () => {
    resolveAgentSelectionStub.resolves({ agentId: '0XxA', agentVersionId: '0X9V3' });
    await run('--api-name', 'Order_Agent', '--version', 'v3', '--suite-id', '1wbA', '--limit', '5');
    expect(resolveAgentSelectionStub.firstCall.args[1]).to.include({ apiName: 'Order_Agent', version: 'v3' });
    expect(getRunHistoryStub.firstCall.args[0]).to.deep.equal({
      agentId: '0XxA',
      agentVersionId: '0X9V3',
      testSuiteId: '1wbA',
      limit: 5,
    });
  });

  it('rejects a limit over 20', async () => {
    const err = await expectError(run('--api-name', 'Order_Agent', '--limit', '21'));
    expect(err.message).to.include('20');
    expect(getRunHistoryStub.called).to.be.false;
  });

  it('shows suite IDs when the suite list fails', async () => {
    listTestSuitesStub.rejects(new Error('nope'));
    const result = await run('--api-name', 'Order_Agent');
    expect(result.runs[0]).to.not.have.property('testSuiteName');
    expect(uxStubs.table.firstCall.firstArg.data[0].suite).to.equal('1wbRZ0000000001AAA');
  });

  it('says when there are no runs', async () => {
    getRunHistoryStub.resolves({ runs: [] });
    expect(await run('--api-name', 'Order_Agent')).to.deep.equal({ runs: [] });
    expect(listTestSuitesStub.called).to.be.false;
    expect(uxStubs.table.called).to.be.false;
    expect(uxStubs.log.called).to.be.true;
  });

  it('asks for --version when the org requires agentVersionId (exit 4)', async () => {
    getRunHistoryStub.rejects(new Error('Required parameter agentVersionId is missing'));
    const err = await expectError(run('--api-name', 'Order_Agent'));
    expect(err).to.include({ name: 'VersionRequired', exitCode: 4 });
    expect(err.actions.join(' ')).to.include('--version');
  });

  it('reports other failures as HistoryFailed (exit 4)', async () => {
    resolveAgentSelectionStub.resolves({ agentId: '0XxA', agentVersionId: '0X9V3' });
    getRunHistoryStub.rejects(new Error('Invalid agentVersionId'));
    const err = await expectError(run('--api-name', 'Order_Agent', '--version', 'v3'));
    expect(err).to.include({ name: 'HistoryFailed', exitCode: 4 });
  });
});

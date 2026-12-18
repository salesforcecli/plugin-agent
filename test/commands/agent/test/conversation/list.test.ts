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

const SUITES = [
  { testSuiteId: '1wbB', name: 'Returns', createdDate: '2026-12-02T10:00:00.000Z' },
  { testSuiteId: '1wbA', name: 'Orders', createdDate: '2026-12-01T10:00:00.000Z' },
];

describe('agent test conversation list', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let uxStubs: ReturnType<typeof stubSfCommandUx>;
  let resolveAgentSelectionStub: sinon.SinonStub;
  let listTestSuitesStub: sinon.SinonStub;
  let AgentTestConversationList: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    uxStubs = stubSfCommandUx($$.SANDBOX);
    resolveAgentSelectionStub = $$.SANDBOX.stub().resolves({ agentId: '0XxA' });
    listTestSuitesStub = $$.SANDBOX.stub().resolves(SUITES);

    const mod = await esmock('../../../../../src/commands/agent/test/conversation/list.js', {
      '@salesforce/agents': {
        ConversationTester: class {
          public listTestSuites = listTestSuitesStub;
        },
      },
      '../../../../../src/conversationSuite.js': { resolveAgentSelection: resolveAgentSelectionStub },
    });
    AgentTestConversationList = mod.default;
  });

  afterEach(() => {
    $$.restore();
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<any> =>
    AgentTestConversationList.run([...args, '--target-org', testOrg.username]);

  it('lists the suites of the agent with the API name', async () => {
    const result = await run('--api-name', 'Order_Agent');

    expect(resolveAgentSelectionStub.firstCall.args[1]).to.deep.equal({
      apiName: 'Order_Agent',
      projectId: undefined,
    });
    expect(listTestSuitesStub.calledOnceWith('0XxA')).to.be.true;
    expect(result).to.deep.equal(SUITES);
    const table = uxStubs.table.firstCall.firstArg;
    expect(table.columns.map((column: any) => column.name)).to.deep.equal(['Name', 'Id', 'Created Date']);
    expect(table.sort).to.deep.equal({ name: 'asc' });
  });

  it('lists the suites of a project', async () => {
    resolveAgentSelectionStub.resolves({ agentId: '1bYA' });
    await run('--project-id', '1bYA');
    expect(resolveAgentSelectionStub.firstCall.args[1]).to.include({ projectId: '1bYA' });
    expect(listTestSuitesStub.calledOnceWith('1bYA')).to.be.true;
  });

  it('says when the agent has no suites', async () => {
    listTestSuitesStub.resolves([]);
    expect(await run('--api-name', 'Order_Agent')).to.deep.equal([]);
    expect(uxStubs.table.called).to.be.false;
    expect(uxStubs.log.firstCall.firstArg).to.include('Order_Agent');
  });

  it('requires exactly one of --api-name and --project-id', async () => {
    let err: any;
    try {
      await run('--api-name', 'Order_Agent', '--project-id', '1bYA');
    } catch (e) {
      err = e;
    }
    expect(err?.message).to.match(/cannot also be provided|exactly one/i);
  });

  it('reports a failed list as ListFailed (exit 4)', async () => {
    listTestSuitesStub.rejects(new Error('socket hang up'));
    let err: any;
    try {
      await run('--api-name', 'Order_Agent');
    } catch (e) {
      err = e;
    }
    expect(err).to.include({ name: 'ListFailed', exitCode: 4 });
    expect(err.message).to.include('socket hang up');
  });
});

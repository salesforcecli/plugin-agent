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

import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';
import YAML from 'yaml';
import { SfCommand, stubSfCommandUx } from '@salesforce/sf-plugins-core';
import { TestContext, MockTestOrgData } from '@salesforce/core/testSetup';

const SAVED = {
  testSuiteId: '1wbA',
  testCases: [
    {
      testCaseId: '1wcA',
      conversationGoal: 'Cancel my order & refund it',
      expectedActions: '["Cancel_Order"]',
    },
  ],
};

describe('agent test conversation retrieve', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let tmpDir: string;
  let cwd: string;
  let uxStubs: ReturnType<typeof stubSfCommandUx>;
  let confirmStub: sinon.SinonStub;
  let getTestCasesStub: sinon.SinonStub;
  let listTestSuitesStub: sinon.SinonStub;
  let resolveAgentSelectionStub: sinon.SinonStub;
  let AgentTestConversationRetrieve: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    uxStubs = stubSfCommandUx($$.SANDBOX);
    confirmStub = $$.SANDBOX.stub(SfCommand.prototype, 'confirm').resolves(true);
    tmpDir = mkdtempSync(join(tmpdir(), 'clt-retrieve-'));
    cwd = process.cwd();
    process.chdir(tmpDir);

    getTestCasesStub = $$.SANDBOX.stub().resolves(SAVED);
    listTestSuitesStub = $$.SANDBOX.stub().resolves([{ testSuiteId: '1wbA', name: 'Order Returns/2026' }]);
    resolveAgentSelectionStub = $$.SANDBOX.stub().resolves({ agentId: '0XxA' });

    // Partial mock: the real savedSuiteToCltSpec converts the response.
    const mod = await esmock('../../../../../src/commands/agent/test/conversation/retrieve.js', {
      '@salesforce/agents': {
        ConversationTester: class {
          public getTestCases = getTestCasesStub;
          public listTestSuites = listTestSuitesStub;
        },
      },
      '../../../../../src/conversationSuite.js': { resolveAgentSelection: resolveAgentSelectionStub },
    });
    AgentTestConversationRetrieve = mod.default;
  });

  afterEach(() => {
    process.chdir(cwd);
    $$.restore();
    rmSync(tmpDir, { recursive: true, force: true });
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<any> =>
    AgentTestConversationRetrieve.run(['--suite-id', '1wbA', ...args, '--target-org', testOrg.username]);

  const expectError = async (promise: Promise<unknown>): Promise<any> => {
    try {
      await promise;
    } catch (e) {
      return e;
    }
    expect.fail('expected the command to throw');
  };

  it('writes the suite as a spec, named by suite ID, with comments', async () => {
    const result = await run();

    const path = join('specs', '1wbA-conversation.yaml');
    expect(result.path).to.equal(path);
    const text = readFileSync(join(tmpDir, path), 'utf-8');
    expect(text.startsWith('#')).to.be.true;
    expect(text).to.include('subjectName');
    const spec = YAML.parse(text);
    expect(spec).to.deep.equal(result.spec);
    expect(spec).to.deep.equal({
      name: '1wbA',
      testScope: 'CONVERSATION_LEVEL',
      testCases: [
        {
          id: '1wcA',
          conversationGoal: 'Cancel my order & refund it',
          scorers: [{ name: 'task_resolution' }, { name: 'action_sequence_match', expected: '["Cancel_Order"]' }],
        },
      ],
    });
    expect(listTestSuitesStub.called).to.be.false;
    expect(uxStubs.log.args.flat().join('\n')).to.include('Wrote 1 test cases');
  });

  it('with --api-name, names the spec and file after the suite and sets subjectName', async () => {
    const result = await run('--api-name', 'Order_Agent');

    expect(listTestSuitesStub.calledOnceWith('0XxA')).to.be.true;
    expect(result.path).to.equal(join('specs', 'Order_Returns_2026-conversation.yaml'));
    expect(result.spec).to.include({ name: 'Order Returns/2026', subjectType: 'AGENT', subjectName: 'Order_Agent' });
  });

  it("reports a suite that isn't the agent's as SuiteNotForAgent (exit 2)", async () => {
    listTestSuitesStub.resolves([{ testSuiteId: '1wbZ', name: 'Other' }]);
    const err = await expectError(run('--api-name', 'Order_Agent'));
    expect(err).to.include({ name: 'SuiteNotForAgent', exitCode: 2 });
  });

  it('with --project-id, names the spec after the suite and says to add project:', async () => {
    const result = await run('--project-id', '1bYA');

    expect(resolveAgentSelectionStub.firstCall.args[1]).to.deep.equal({ apiName: undefined, projectId: '1bYA' });
    expect(result.spec.name).to.equal('Order Returns/2026');
    expect(result.spec).to.not.have.property('subjectName');
    expect(result.spec).to.not.have.property('project');
    const text = readFileSync(join(tmpDir, result.path as string), 'utf-8');
    expect(text).to.include('project: { projectId: 1bYA');
    expect(uxStubs.log.args.flat().join('\n')).to.include('projectId: 1bYA');
  });

  it('rejects --api-name with --project-id', async () => {
    await expectError(run('--api-name', 'Order_Agent', '--project-id', '1bYA'));
    expect(getTestCasesStub.called).to.be.false;
  });

  it("reports a suite list it can't read as SuiteLookupFailed (exit 4), not SuiteNotForAgent", async () => {
    listTestSuitesStub.rejects(Object.assign(new Error('socket hang up'), { name: 'ERROR_HTTP_503' }));
    const err = await expectError(run('--api-name', 'Order_Agent'));
    expect(err).to.include({ name: 'SuiteLookupFailed', exitCode: 4 });
    expect(err.message).to.include('socket hang up');
  });

  it('reports a missing suite as SuiteNotFound (exit 2)', async () => {
    getTestCasesStub.rejects(Object.assign(new Error('Test suite not found'), { name: 'NOT_FOUND' }));
    const err = await expectError(run());
    expect(err).to.include({ name: 'SuiteNotFound', exitCode: 2 });
  });

  it('writes to --output-file, keeping long values on one line', async () => {
    const goal = 'x'.repeat(200);
    getTestCasesStub.resolves({ ...SAVED, testCases: [{ testCaseId: '1wcA', conversationGoal: goal }] });
    const path = join(tmpDir, 'out', 'my.yaml');
    await run('--output-file', path);
    expect(readFileSync(path, 'utf-8')).to.include(`conversationGoal: ${goal}\n`);
  });

  describe('when the file exists', () => {
    let path: string;
    beforeEach(() => {
      path = join(tmpDir, 'existing.yaml');
      writeFileSync(path, 'old', 'utf-8');
    });

    it('overwrites it when confirmed', async () => {
      await run('--output-file', path);
      expect(confirmStub.calledOnce).to.be.true;
      expect(readFileSync(path, 'utf-8')).to.not.equal('old');
    });

    it('keeps it when not confirmed (exit 1)', async () => {
      confirmStub.resolves(false);
      const err = await expectError(run('--output-file', path));
      expect(err).to.include({ name: 'Aborted', exitCode: 1 });
      expect(readFileSync(path, 'utf-8')).to.equal('old');
    });

    it('overwrites it without asking with --force-overwrite', async () => {
      await run('--output-file', path, '--force-overwrite');
      expect(confirmStub.called).to.be.false;
      expect(readFileSync(path, 'utf-8')).to.not.equal('old');
    });

    it('fails with --json instead of asking (exit 1)', async () => {
      const err = await expectError(run('--output-file', path, '--json'));
      expect(err).to.include({ name: 'FileExists', exitCode: 1 });
      expect(confirmStub.called).to.be.false;
      expect(existsSync(path)).to.be.true;
    });
  });
});

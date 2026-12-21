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

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';
import { SfCommand, stubSfCommandUx } from '@salesforce/sf-plugins-core';
import { TestContext, MockTestOrgData } from '@salesforce/core/testSetup';

const SAVED = {
  testSuiteId: '1wbA',
  testCases: [
    { testCaseId: '1wcA', conversationGoal: 'Cancel my order', expectedActions: '["Cancel_Order"]' },
    { testCaseId: '1wcB', conversationGoal: 'Where is my order?' },
  ],
};

// Keeps 1wcA with a new expected action list, drops 1wcB, and adds a test case.
const SPEC = `name: Orders
testScope: CONVERSATION_LEVEL
testCases:
  - id: 1wcA
    conversationGoal: Cancel my order
    scorers:
      - name: task_resolution
      - name: action_sequence_match
        expected: '["Cancel_Order","Issue_Refund"]'
  - conversationGoal: Return my order
`;

const RESULTS = [
  { changeType: 'UPDATE', testCaseId: '1wcA', status: 'SUCCESS' },
  { changeType: 'ADD', testCaseId: '1wcN', status: 'SUCCESS' },
  { changeType: 'DELETE', testCaseId: '1wcB', status: 'SUCCESS' },
];

describe('agent test conversation update', () => {
  const $$ = new TestContext();
  let testOrg: MockTestOrgData;
  let tmpDir: string;
  let specFile: string;
  let uxStubs: ReturnType<typeof stubSfCommandUx>;
  let confirmStub: sinon.SinonStub;
  let getTestCasesStub: sinon.SinonStub;
  let patchTestCasesStub: sinon.SinonStub;
  let listTestSuitesStub: sinon.SinonStub;
  let resolveAgentSelectionStub: sinon.SinonStub;
  let AgentTestConversationUpdate: any;

  beforeEach(async () => {
    testOrg = new MockTestOrgData();
    await $$.stubAuths(testOrg);
    uxStubs = stubSfCommandUx($$.SANDBOX);
    confirmStub = $$.SANDBOX.stub(SfCommand.prototype, 'confirm').resolves(true);
    tmpDir = mkdtempSync(join(tmpdir(), 'clt-update-'));
    specFile = join(tmpDir, 'spec.yaml');
    writeFileSync(specFile, SPEC, 'utf-8');

    getTestCasesStub = $$.SANDBOX.stub().resolves(SAVED);
    patchTestCasesStub = $$.SANDBOX.stub().resolves({ testSuiteId: '1wbA', results: RESULTS });
    listTestSuitesStub = $$.SANDBOX.stub().resolves([{ testSuiteId: '1wbA', name: 'Orders' }]);
    resolveAgentSelectionStub = $$.SANDBOX.stub().resolves({ agentId: '0XxA' });

    // Partial mocks: the real spec reader and diffCltSpecWithSavedSuite run.
    const mod = await esmock('../../../../../src/commands/agent/test/conversation/update.js', {
      '@salesforce/agents': {
        ConversationTester: class {
          public getTestCases = getTestCasesStub;
          public patchTestCases = patchTestCasesStub;
          public listTestSuites = listTestSuitesStub;
        },
      },
      '../../../../../src/conversationSuite.js': { resolveAgentSelection: resolveAgentSelectionStub },
    });
    AgentTestConversationUpdate = mod.default;
  });

  afterEach(() => {
    $$.restore();
    rmSync(tmpDir, { recursive: true, force: true });
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<any> =>
    AgentTestConversationUpdate.run([
      '--suite-id',
      '1wbA',
      '--spec',
      specFile,
      ...args,
      '--target-org',
      testOrg.username,
    ]);

  const expectError = async (promise: Promise<unknown>): Promise<any> => {
    try {
      await promise;
    } catch (e) {
      return e;
    }
    expect.fail('expected the command to throw');
  };

  it('sends only the changes, after confirming', async () => {
    const result = await run();

    expect(confirmStub.firstCall.args[0].message).to.include('1wbA');
    expect(patchTestCasesStub.firstCall.args).to.deep.equal([
      '1wbA',
      [
        { changeType: 'UPDATE', testCaseId: '1wcA', testCase: { expectedActions: '["Cancel_Order","Issue_Refund"]' } },
        { changeType: 'ADD', testCase: { conversationGoal: 'Return my order' } },
        { changeType: 'DELETE', testCaseId: '1wcB' },
      ],
    ]);
    expect(result).to.include({ suiteId: '1wbA', preview: false, added: 1, updated: 1, deleted: 1 });
    expect(result.changes[0]).to.deep.include({ fields: ['scorers.action_sequence_match'], status: 'SUCCESS' });
    expect(result.changes[1]).to.include({ changeType: 'ADD', testCaseId: '1wcN', testCaseNumber: 2 });
    expect(process.exitCode).to.equal(undefined);
  });

  it('warns about scorer changes it cannot make', async () => {
    getTestCasesStub.resolves({
      ...SAVED,
      scorers: [
        { name: 'task_resolution', scorerType: 'OOTB' },
        { name: 'action_sequence_match', scorerType: 'OOTB' },
      ],
    });
    // The added test case leaves out task_resolution.
    await run('--preview');

    expect(uxStubs.warn.calledOnce).to.be.true;
    const warning = String(uxStubs.warn.firstCall.firstArg);
    expect(warning).to.include('Test case 2 leaves out task_resolution');
    expect(warning).to.not.include('Test case 1');
  });

  it('warns about a scorer the spec adds that the suite does not have', async () => {
    getTestCasesStub.resolves({ ...SAVED, scorers: [{ name: 'action_sequence_match', scorerType: 'OOTB' }] });
    // Test case 1 has task_resolution, which the suite doesn't have.
    await run('--preview');
    const warning = String(uxStubs.warn.firstCall.firstArg);
    expect(warning).to.include('Test case 1 adds task_resolution');
  });

  it("warns about suite-level fields, which it doesn't change", async () => {
    writeFileSync(
      specFile,
      SPEC.replace('testScope', 'subjectName: Order_Agent\nmaxTurns: 8\npersona: DISTRACTED\ntestScope').replace(
        'name: Orders',
        'name: Orders 2'
      ),
      'utf-8'
    );
    await run('--preview');
    const warnings = uxStubs.warn.getCalls().map((call) => String(call.firstArg));
    expect(warnings.join('\n')).to.include('name, maxTurns, persona');
  });

  it("doesn't warn about the name when it can't look it up, or when it's the suite ID", async () => {
    writeFileSync(specFile, SPEC.replace('name: Orders', 'name: 1wbA'), 'utf-8');
    await run('--preview');
    expect(uxStubs.warn.called).to.be.false;
  });

  it('still updates when the suite name lookup fails', async () => {
    writeFileSync(specFile, SPEC.replace('testScope', 'subjectName: Order_Agent\ntestScope'), 'utf-8');
    listTestSuitesStub.rejects(new Error('socket hang up'));
    const result = await run('--no-prompt');
    expect(result).to.include({ added: 1, updated: 1, deleted: 1 });
    expect(uxStubs.log.args.flat().join('\n')).to.include('suite 1wbA');
  });

  it('says to retrieve again into the same spec after adding test cases', async () => {
    await run('--no-prompt');
    const logged = uxStubs.log.args.flat().join('\n');
    expect(logged).to.include(
      `agent test conversation retrieve --suite-id 1wbA --output-file ${specFile} --force-overwrite`
    );
    expect(logged).not.to.include('add them back');
  });

  it("keeps the spec's agent in the retrieve hint, and names the fields retrieve drops", async () => {
    writeFileSync(specFile, SPEC.replace('testScope', 'subjectName: Order_Agent\nmaxTurns: 8\ntestScope'), 'utf-8');
    await run('--no-prompt');
    const logged = uxStubs.log.args.flat().join('\n');
    expect(logged).to.include('retrieve --suite-id 1wbA --api-name Order_Agent --output-file');
    expect(logged).to.include("doesn't have the spec's maxTurns, so add them back");
  });

  it('uses --project-id in the retrieve hint for a draft agent', async () => {
    writeFileSync(
      specFile,
      SPEC.replace('testScope', 'project:\n  projectId: 1bYA\n  projectVersionId: 1bZA\ntestScope'),
      'utf-8'
    );
    await run('--no-prompt');
    const logged = uxStubs.log.args.flat().join('\n');
    expect(logged).to.include('retrieve --suite-id 1wbA --project-id 1bYA --output-file');
    expect(logged).to.include("doesn't have the spec's project, so add them back");
  });

  it('quotes a spec path with spaces in the retrieve hint', async () => {
    specFile = join(tmpDir, 'my spec.yaml');
    writeFileSync(specFile, SPEC, 'utf-8');
    await run('--no-prompt');
    expect(uxStubs.log.args.flat().join('\n')).to.include(`--output-file "${specFile}" --force-overwrite`);
  });

  it("doesn't say to retrieve again when nothing was added", async () => {
    writeFileSync(specFile, SPEC.replace('  - conversationGoal: Return my order\n', ''), 'utf-8');
    patchTestCasesStub.resolves({ testSuiteId: '1wbA', results: [RESULTS[0], RESULTS[2]] });
    await run('--no-prompt');
    expect(uxStubs.log.args.flat().join('\n')).not.to.include('agent test conversation retrieve');
  });

  it('names the suite when the spec names its agent', async () => {
    writeFileSync(specFile, SPEC.replace('testScope', 'subjectName: Order_Agent\ntestScope'), 'utf-8');
    await run('--no-prompt');
    expect(resolveAgentSelectionStub.firstCall.args[1]).to.include({ apiName: 'Order_Agent' });
    expect(uxStubs.log.args.flat().join('\n')).to.include('"Orders" (1wbA)');
  });

  it('shows the changes without sending them with --preview', async () => {
    const result = await run('--preview');

    expect(patchTestCasesStub.called).to.be.false;
    expect(confirmStub.called).to.be.false;
    expect(result).to.include({ preview: true, added: 1, updated: 1, deleted: 1 });
    expect(result.changes.every((change: any) => change.status === undefined)).to.be.true;
    const table = uxStubs.table.firstCall.firstArg;
    expect(table.columns.map((column: any) => column.name)).to.include('Fields');
    expect(table.data[0]).to.include({ change: 'Update', id: '1wcA', fields: 'scorers.action_sequence_match' });
  });

  it("doesn't send anything when the suite already matches", async () => {
    getTestCasesStub.resolves({
      testSuiteId: '1wbA',
      testCases: [
        { testCaseId: '1wcA', conversationGoal: 'Cancel my order', expectedActions: '["Cancel_Order","Issue_Refund"]' },
      ],
    });
    writeFileSync(specFile, SPEC.replace('  - conversationGoal: Return my order\n', ''), 'utf-8');
    const result = await run();
    expect(result).to.deep.equal({ suiteId: '1wbA', preview: false, added: 0, updated: 0, deleted: 0, changes: [] });
    expect(confirmStub.called).to.be.false;
    expect(patchTestCasesStub.called).to.be.false;
  });

  it("doesn't send anything when not confirmed (exit 1)", async () => {
    confirmStub.resolves(false);
    expect(await expectError(run())).to.include({ name: 'Aborted', exitCode: 1 });
    expect(patchTestCasesStub.called).to.be.false;
  });

  it('requires --no-prompt with --json (exit 1), before calling the org', async () => {
    expect(await expectError(run('--json'))).to.include({ name: 'NoPromptRequired', exitCode: 1 });
    expect(getTestCasesStub.called).to.be.false;
    expect(patchTestCasesStub.called).to.be.false;
  });

  it('previews with --json and without --no-prompt', async () => {
    expect(await run('--json', '--preview')).to.include({ preview: true });
  });

  it('warns when every saved test case would be deleted', async () => {
    // A spec without ids, such as one written by hand.
    writeFileSync(
      specFile,
      'name: Orders\ntestScope: CONVERSATION_LEVEL\ntestCases:\n  - conversationGoal: Cancel my order\n  - conversationGoal: Return my order\n',
      'utf-8'
    );
    const result = await run('--preview');
    expect(result).to.include({ added: 2, deleted: 2 });
    expect(
      uxStubs.warn
        .getCalls()
        .map((call) => String(call.firstArg))
        .join('\n')
    ).to.include('All 2 test cases in the suite will be deleted');
  });

  it("doesn't warn when some saved test cases are kept", async () => {
    await run('--preview');
    expect(
      uxStubs.warn
        .getCalls()
        .map((call) => String(call.firstArg))
        .join('\n')
    ).to.not.include('will be deleted');
  });

  it("rejects an id that isn't in the suite (exit 1)", async () => {
    writeFileSync(specFile, SPEC.replace('id: 1wcA', 'id: 1wcZ'), 'utf-8');
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'InvalidTestCaseId', exitCode: 1 });
    expect(err.message).to.include('1wcZ');
    expect(patchTestCasesStub.called).to.be.false;
  });

  it('reports an invalid spec without calling the org', async () => {
    writeFileSync(specFile, 'name: Orders\ntestScope: CONVERSATION_LEVEL\ntestCases: []\n', 'utf-8');
    const err = await expectError(run('--no-prompt'));
    expect(err.exitCode).to.equal(1);
    expect(getTestCasesStub.called).to.be.false;
  });

  it('sets exit code 1 and lists the changes that failed', async () => {
    patchTestCasesStub.resolves({
      testSuiteId: '1wbA',
      results: [RESULTS[0], { changeType: 'ADD', status: 'FAILED', message: 'Goal is too long' }],
    });
    const result = await run('--no-prompt');

    expect(result).to.include({ added: 0, updated: 1, deleted: 0 });
    expect(result.changes[1]).to.include({ status: 'FAILED', message: 'Goal is too long' });
    // The org didn't report on the DELETE.
    expect(result.changes[2].status).to.equal('FAILED');
    expect(result.changes[2].message).to.be.a('string').and.not.empty;
    expect(process.exitCode).to.equal(1);
    expect(uxStubs.warn.calledOnce).to.be.true;
    const table = uxStubs.table.firstCall.firstArg;
    expect(table.data).to.have.length(2);
    expect(table.columns.map((column: any) => column.name)).to.include('Message');
  });

  it("counts a result for a different change as failed, so it isn't reported as made", async () => {
    patchTestCasesStub.resolves({
      testSuiteId: '1wbA',
      // The DELETE's result names another test case, and the UPDATE and ADD results are swapped.
      results: [RESULTS[1], RESULTS[0], { changeType: 'DELETE', testCaseId: '1wcZ', status: 'SUCCESS' }],
    });
    const result = await run('--no-prompt');

    expect(result).to.include({ added: 0, updated: 0, deleted: 0 });
    expect(result.changes.every((change: any) => change.status === 'FAILED')).to.be.true;
    expect(result.changes[0].message).to.include('different change');
    expect(result.changes[1].testCaseId).to.be.undefined;
    expect(process.exitCode).to.equal(1);
  });

  it("keeps the org's message on a result that doesn't match", async () => {
    patchTestCasesStub.resolves({
      testSuiteId: '1wbA',
      results: [{ changeType: 'ADD', status: 'FAILED', message: 'Goal is too long' }, RESULTS[1], RESULTS[2]],
    });
    const result = await run('--no-prompt');
    expect(result.changes[0].message).to.include('different change').and.include('Goal is too long');
  });

  it('accepts UPDATE and DELETE results without a test case ID', async () => {
    patchTestCasesStub.resolves({
      testSuiteId: '1wbA',
      results: [{ changeType: 'UPDATE', status: 'SUCCESS' }, RESULTS[1], { changeType: 'DELETE', status: 'SUCCESS' }],
    });
    const result = await run('--no-prompt');
    expect(result).to.include({ added: 1, updated: 1, deleted: 1 });
    expect(process.exitCode).to.equal(undefined);
  });

  it('reports an org without expected-value support as ExpectedValuesNotSupported (exit 1)', async () => {
    patchTestCasesStub.rejects(
      Object.assign(new Error('Unrecognized field "expectedActions" (class TestCaseInput)'), {
        name: 'JSON_PARSER_ERROR',
      })
    );
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'ExpectedValuesNotSupported', exitCode: 1 });
    expect(err.message).to.include('expectedActions');
  });

  it('reports a rejected request as UpdateRejected (exit 1)', async () => {
    patchTestCasesStub.rejects(Object.assign(new Error('conversationGoal is required'), { name: 'BAD_REQUEST' }));
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'UpdateRejected', exitCode: 1 });
    expect(err.message).to.include('conversationGoal is required');
  });

  it("reports Core's all-or-nothing 400 as UpdateRejected (exit 1) with its message, not as a missing suite", async () => {
    const message =
      "changes[0] (UPDATE 1wcA): Test case 1wcA does not belong to the specified test suite.; changes[1] (ADD new): Test suite has no context variable 'X'.; No changes were applied.";
    patchTestCasesStub.rejects(Object.assign(new Error(message), { name: 'BAD_REQUEST' }));
    const err = await expectError(run('--no-prompt'));
    expect(err).to.include({ name: 'UpdateRejected', exitCode: 1 });
    expect(err.message).to.include(message);
  });

  it('reports a NOT_FOUND from the update as UpdateRejected (exit 1), since the suite was just read', async () => {
    patchTestCasesStub.rejects(Object.assign(new Error('Test case 1wcA not found'), { name: 'NOT_FOUND' }));
    expect(await expectError(run('--no-prompt'))).to.include({ name: 'UpdateRejected', exitCode: 1 });
  });

  it('reports an org without the update endpoint as NotSupported (exit 4)', async () => {
    patchTestCasesStub.rejects(
      Object.assign(new Error('The requested resource does not exist'), { name: 'NOT_FOUND' })
    );
    expect(await expectError(run('--no-prompt'))).to.include({ name: 'NotSupported', exitCode: 4 });
  });

  it('reports a server failure as OperationFailed (exit 4)', async () => {
    patchTestCasesStub.rejects(new Error('socket hang up'));
    expect(await expectError(run('--no-prompt'))).to.include({ name: 'OperationFailed', exitCode: 4 });
  });
});

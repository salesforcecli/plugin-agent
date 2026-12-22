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

/* eslint-disable @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-explicit-any */

import { expect } from 'chai';
import sinon from 'sinon';
import { SfError } from '@salesforce/core';
import {
  confirmChange,
  findSuiteName,
  escapeSoql,
  getSavedSuite,
  isOrgRejection,
  resolveAgentSelection,
  sameId,
  suiteLabel,
  requirePromptable,
  toSuiteError,
} from '../src/conversationSuite.js';

const expectError = async (promise: Promise<unknown>): Promise<any> => {
  try {
    await promise;
  } catch (e) {
    return e;
  }
  expect.fail('expected the call to throw');
};

/** A Connect API error as jsforce reports it: the error code is the name. */
const apiError = (errorCode: string, message: string): Error => Object.assign(new Error(message), { name: errorCode });

describe('conversationSuite', () => {
  afterEach(() => sinon.restore());

  describe('resolveAgentSelection', () => {
    let queryStub: sinon.SinonStub;
    const org = (): any => ({ getConnection: sinon.stub().returns({ query: queryStub }) });

    beforeEach(() => {
      queryStub = sinon.stub();
      queryStub.onFirstCall().resolves({ records: [{ Id: '0XxA' }] });
      queryStub.onSecondCall().resolves({ records: [{ Id: '0X9V3' }] });
    });

    it('uses a project ID as the agent ID without a query', async () => {
      expect(await resolveAgentSelection(org(), { projectId: '1bYA' })).to.deep.equal({ agentId: '1bYA' });
      expect(queryStub.called).to.be.false;
    });

    it('resolves an API name, escaping it in the query', async () => {
      expect(await resolveAgentSelection(org(), { apiName: "Order's" })).to.deep.equal({ agentId: '0XxA' });
      expect(queryStub.firstCall.args[0]).to.equal("SELECT Id FROM BotDefinition WHERE DeveloperName = 'Order\\'s'");
    });

    it('resolves a version', async () => {
      const result = await resolveAgentSelection(org(), { apiName: 'Order_Agent', version: 'v3' });
      expect(result).to.deep.equal({ agentId: '0XxA', agentVersionId: '0X9V3' });
      expect(queryStub.secondCall.args[0]).to.equal(
        "SELECT Id FROM BotVersion WHERE BotDefinitionId = '0XxA' AND DeveloperName = 'v3'"
      );
    });

    it('reports a missing agent as AgentNotFound (exit 2)', async () => {
      queryStub.onFirstCall().resolves({ records: [] });
      const err = await expectError(resolveAgentSelection(org(), { apiName: 'Nope' }));
      expect(err).to.include({ name: 'AgentNotFound', exitCode: 2 });
      expect(err.message).to.include("Agent 'Nope' not found");
    });

    it('with latestVersion and no version, resolves the newest version', async () => {
      const result = await resolveAgentSelection(org(), { apiName: 'Order_Agent' }, undefined, { latestVersion: true });
      expect(result).to.deep.equal({ agentId: '0XxA', agentVersionId: '0X9V3' });
      expect(queryStub.secondCall.args[0]).to.equal(
        "SELECT Id FROM BotVersion WHERE BotDefinitionId = '0XxA' ORDER BY VersionNumber DESC LIMIT 1"
      );
    });

    it('with latestVersion, reports an agent without versions as AgentVersionNotFound (exit 2)', async () => {
      queryStub.onSecondCall().resolves({ records: [] });
      const err = await expectError(
        resolveAgentSelection(org(), { apiName: 'Order_Agent' }, undefined, { latestVersion: true })
      );
      expect(err).to.include({ name: 'AgentVersionNotFound', exitCode: 2 });
      expect(err.message).to.include('has no versions');
    });

    it('uses the --api-version connection', async () => {
      const o = org();
      await resolveAgentSelection(o, { apiName: 'Order_Agent' }, '66.0');
      expect(o.getConnection.calledOnceWith('66.0')).to.be.true;
    });

    it('reports a missing version as AgentVersionNotFound (exit 2)', async () => {
      queryStub.onSecondCall().resolves({ records: [] });
      const err = await expectError(resolveAgentSelection(org(), { apiName: 'Order_Agent', version: 'v9' }));
      expect(err).to.include({ name: 'AgentVersionNotFound', exitCode: 2 });
    });

    it('reports a failed query as AgentLookupFailed (exit 4)', async () => {
      queryStub.onFirstCall().rejects(new Error('socket hang up'));
      const err = await expectError(resolveAgentSelection(org(), { apiName: 'Order_Agent' }));
      expect(err).to.include({ name: 'AgentLookupFailed', exitCode: 4 });
      expect(err.message).to.include('socket hang up');
    });
  });

  describe('toSuiteError', () => {
    const map = (e: Error): SfError =>
      toSuiteError(e, '1wbA', (reason) => `Failed to get the conversation-level test suite: ${reason}`);

    it('maps a missing suite and an invalid ID to SuiteNotFound (exit 2)', () => {
      expect(map(apiError('NOT_FOUND', 'Test suite not found for workbook: 1wbA'))).to.include({
        name: 'SuiteNotFound',
        exitCode: 2,
      });
      expect(map(apiError('BAD_REQUEST', 'Invalid testSuiteId format'))).to.include({
        name: 'SuiteNotFound',
        exitCode: 2,
      });
    });

    it("doesn't treat other 'not found' or 'invalid' messages as a missing suite", () => {
      for (const message of [
        'Invalid field id',
        'No cell found for test case 1wcA',
        'Context variable X does not exist',
        "'agentId' and 'agentVersionId' must both be provided together",
      ]) {
        expect(map(apiError('BAD_REQUEST', message)), message).to.include({ name: 'OperationFailed', exitCode: 4 });
      }
    });

    it('maps a suite that is not conversation-level to SuiteNotConversationLevel (exit 2)', () => {
      const err = map(apiError('BAD_REQUEST', 'Test suite 1wbA is not a conversation-level test suite'));
      expect(err).to.include({ name: 'SuiteNotConversationLevel', exitCode: 2 });
      expect(err.message).to.equal("Test suite 1wbA isn't a conversation-level test suite.");
    });

    it('maps a missing endpoint to NotSupported (exit 4)', () => {
      expect(map(apiError('NOT_FOUND', 'The requested resource does not exist'))).to.include({
        name: 'NotSupported',
        exitCode: 4,
      });
    });

    it('maps other failures to OperationFailed (exit 4) with the server message', () => {
      const err = map(new Error('socket hang up'));
      expect(err).to.include({ name: 'OperationFailed', exitCode: 4 });
      expect(err.message).to.equal('Failed to get the conversation-level test suite: socket hang up');
    });
  });

  it('isOrgRejection tells rejections from server failures', () => {
    expect(isOrgRejection(SfError.wrap(apiError('BAD_REQUEST', 'x')))).to.be.true;
    expect(isOrgRejection(SfError.wrap(apiError('FUNCTIONALITY_NOT_ENABLED', 'x')))).to.be.true;
    expect(isOrgRejection(SfError.wrap(apiError('INTERNAL_SERVER_ERROR', 'x')))).to.be.false;
    expect(isOrgRejection(SfError.wrap(apiError('ERROR_HTTP_503', 'x')))).to.be.false;
    expect(isOrgRejection(SfError.wrap(new Error('socket hang up')))).to.be.false;
  });

  it('requirePromptable requires --no-prompt with --json (exit 1)', () => {
    expect(() => requirePromptable({ jsonEnabled: () => true }, false))
      .to.throw()
      .with.property('exitCode', 1);
    requirePromptable({ jsonEnabled: () => true }, true);
    requirePromptable({ jsonEnabled: () => false }, false);
  });

  it('getSavedSuite maps errors', async () => {
    const tester: any = { getTestCases: sinon.stub().rejects(apiError('NOT_FOUND', 'Test suite not found')) };
    const err = await expectError(getSavedSuite(tester, '1wbA'));
    expect(err).to.include({ name: 'SuiteNotFound', exitCode: 2 });
  });

  it('findSuiteName finds the suite by 15- or 18-character ID', async () => {
    const tester: any = {
      listTestSuites: sinon.stub().resolves([{ testSuiteId: '1wbRZ0000000001AAA', name: 'Orders' }]),
    };
    expect(await findSuiteName(tester, '0XxA', '1wbRZ0000000001')).to.equal('Orders');
    expect(await findSuiteName(tester, '0XxA', '1wbRZ0000000002')).to.be.undefined;
  });

  it("findSuiteName reports a list it can't read as SuiteLookupFailed (exit 4), not as a missing suite", async () => {
    const tester: any = { listTestSuites: sinon.stub().rejects(apiError('INSUFFICIENT_ACCESS', 'No access')) };
    const err = await expectError(findSuiteName(tester, '0XxA', '1wbA'));
    expect(err).to.include({ name: 'SuiteLookupFailed', exitCode: 4 });
    expect(err.message).to.include('No access');
    tester.listTestSuites.rejects(apiError('NOT_FOUND', 'The requested resource does not exist'));
    expect(await expectError(findSuiteName(tester, '0XxA', '1wbA'))).to.include({ name: 'NotSupported', exitCode: 4 });
  });

  it('escapeSoql escapes backslashes and quotes', () => {
    expect(escapeSoql("a\\b'c")).to.equal("a\\\\b\\'c");
  });

  it('suiteLabel and sameId', () => {
    expect(suiteLabel('1wbA', 'Orders')).to.equal('"Orders" (1wbA)');
    expect(suiteLabel('1wbA')).to.equal('1wbA');
    expect(sameId('1wbRZ0000000001AAA', '1wbRZ0000000001')).to.be.true;
  });

  describe('confirmChange', () => {
    const command = (json: boolean, answer: boolean): any => ({
      jsonEnabled: () => json,
      confirm: sinon.stub().resolves(answer),
    });

    it('skips the prompt with --no-prompt', async () => {
      const cmd = command(true, false);
      await confirmChange(cmd, true, 'Sure?');
      expect(cmd.confirm.called).to.be.false;
    });

    it('asks, and throws Aborted (exit 1) when not confirmed', async () => {
      await confirmChange(command(false, true), false, 'Sure?');
      const err = await expectError(confirmChange(command(false, false), false, 'Sure?'));
      expect(err).to.include({ name: 'Aborted', exitCode: 1 });
    });

    it('requires --no-prompt with --json (exit 1)', async () => {
      const cmd = command(true, true);
      const err = await expectError(confirmChange(cmd, false, 'Sure?'));
      expect(err).to.include({ name: 'NoPromptRequired', exitCode: 1 });
      expect(cmd.confirm.called).to.be.false;
    });
  });
});

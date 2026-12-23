const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const test = require('node:test');
const ots = require('tablestore');
const { main: { proto } } = require('tablestore/lib/protocol/tablestore_compiled_proto.js');
const { makeStore } = require('../aliyun.cjs');

const id = '18201f70-c517-4b5a-a23f-b7422c8fc937';

async function localStore(t, handler) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  process.env.OTS_ENDPOINT = 'http://127.0.0.1:' + server.address().port;
  process.env.OTS_INSTANCE = 'inquiry-test';
  process.env.OTS_TABLE = 'inquiries';
  return makeStore({ accessKeyId: 'test-id', accessKeySecret: 'test-secret', securityToken: 'test-token' });
}

test('a Tablestore protobuf conditional conflict returns false, and permission errors still fail', async (t) => {
  let code = 'OTSConditionCheckFail';
  const store = await localStore(t, (req, res) => {
    req.resume();
    res.writeHead(403, { 'x-ots-requestid': 'synthetic-request', 'content-type': 'application/octet-stream' });
    res.end(Buffer.from(proto.Error.encode({ code, message: 'Synthetic fixture' }).finish()));
  });
  assert.equal(await store.insert(id, { payloadHash: 'test' }), false);
  assert.equal(await store.transition(id, 'revision-1', { notificationStatus: 'sent' }), false);
  code = 'OTSNoPermissionAccess';
  await assert.rejects(store.insert(id, { payloadHash: 'test' }), (error) => error.code === code);
});

test('Tablestore preserves inquiry data, 64-bit timestamps and pagination across SDK calls', async (t) => {
  const key = [{ inquiryId: id }];
  const time = 1800000000123;
  const consumed = { capacityUnit: { read: 1, write: 1 } };
  const replies = {
    PutRow: { consumed },
    GetRow: { consumed, row: ots.PlainBufferBuilder.serializeForPutRow(key, [{ payloadHash: 'test' }]) },
    GetRange: {
      consumed,
      rows: ots.PlainBufferBuilder.serializeForPutRow(key, [
        { cargo: '服装' }, { nextSmsAt: ots.Long.fromNumber(time) },
      ]),
      nextStartPrimaryKey: ots.PlainBufferBuilder.serializePrimaryKey([{ inquiryId: 'next' }]),
    },
    UpdateRow: { consumed },
  };
  const requests = {};
  const store = await localStore(t, async (req, res) => {
    const action = req.url.slice(1);
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    requests[action] = proto[action + 'Request'].decode(Buffer.concat(chunks));
    res.writeHead(200, { 'x-ots-requestid': 'synthetic-request', 'content-type': 'application/octet-stream' });
    res.end(proto[action + 'Response'].encode(replies[action]).finish());
  });

  assert.equal(await store.insert(id, { payloadHash: 'test', nextSmsAt: time }), true);
  assert.equal(await store.hash(id), 'test');
  assert.deepEqual(await store.due(time), {
    rows: [{ inquiryId: id, cargo: '服装', nextSmsAt: time }], cursor: 'next',
  });
  assert.equal(await store.transition(id, 'revision-1', { smsStatus: 'sent' }, 'smsRevision'), true);
  assert.equal(requests.PutRow.condition.rowExistence, ots.RowExistenceExpectation.EXPECT_NOT_EXIST);
  assert.deepEqual(requests.GetRow.columnsToGet, ['payloadHash']);
  assert.ok(requests.GetRange.filter.length);
  assert.ok(requests.GetRange.columnsToGet.includes('smsEnabled'));
  assert.ok(requests.UpdateRow.condition.columnCondition.length);
});

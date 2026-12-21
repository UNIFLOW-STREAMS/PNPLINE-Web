const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const https = require('node:https');
const { makeSender, makeSmsSender } = require('../aliyun.cjs');
const { INQUIRY_MAILBOX } = require('../notification-format.cjs');

test('DirectMail and SMS SDKs serialize notifications and require API acknowledgments', async (t) => {
  const calls = [];
  let acknowledge = true;
  const server = http.createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    const query = new URL(req.url, 'http://localhost').searchParams;
    calls.push({
      host: req.headers.host, action: req.headers['x-acs-action'],
      ...Object.fromEntries(query), ...Object.fromEntries(new URLSearchParams(body)),
    });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(acknowledge ? { RequestId: 'ok', Code: 'OK', BizId: 'biz' } : {}));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  // Keep the SDK's request construction and response parsing, but never contact Aliyun.
  t.mock.method(https, 'request', (options) => http.request({
    host: '127.0.0.1', port: server.address().port, path: options.path,
    method: options.method, headers: options.headers,
  }));
  Object.assign(process.env, {
    DM_SENDER: 'sender@example.com', INQUIRY_SMS_PHONE: '13000000000',
    INQUIRY_SMS_SIGN: '测试', INQUIRY_SMS_TEMPLATE: 'SMS_123456',
  });
  const role = { accessKeyId: 'test-id', accessKeySecret: 'test-secret', securityToken: 'test-token' };
  const mail = makeSender(role);
  const sms = makeSmsSender(role);
  const message = { subject: '咨询', htmlBody: '<p>服装</p>' };
  const receipt = { type: '物流询价', number: 'a'.repeat(32) };
  await mail(message);
  await sms(receipt);
  assert.equal(calls[0].host, 'dm.aliyuncs.com');
  assert.equal(calls[0].action, 'SingleSendMail');
  assert.equal(calls[0].ToAddress, INQUIRY_MAILBOX);
  assert.equal(calls[0].HtmlBody, message.htmlBody);
  assert.equal(calls[1].host, 'dysmsapi.aliyuncs.com');
  assert.equal(calls[1].PhoneNumbers, process.env.INQUIRY_SMS_PHONE);
  assert.equal(calls[1].OutId, receipt.number);
  assert.equal(calls[1].action, 'SendSms');
  assert.deepEqual(JSON.parse(calls[1].TemplateParam), receipt);
  acknowledge = false;
  await assert.rejects(mail(message), /direct_mail_not_acknowledged/);
  await assert.rejects(sms(receipt), /sms_not_acknowledged/);
});

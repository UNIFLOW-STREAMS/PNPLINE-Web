const { spawnSync } = require('node:child_process');

// Opt in only after the production API has passed the intake check.
const live = process.argv.includes('--inquiries');
if (live && process.env.SITE_URL !== 'https://pnpline.cn') {
  throw new Error('The inquiry profile requires SITE_URL=https://pnpline.cn');
}
const inquiryEnv = live ? {
  NEXT_PUBLIC_INQUIRY_API_URL: 'https://api.pnpline.cn/v1/inquiries',
  NEXT_PUBLIC_INQUIRY_CONSENT_VERSION: 'pnpline-inquiry-cn-v1',
  NEXT_PUBLIC_INQUIRY_PRIVACY_OPERATOR: '懿多贸易（深圳）有限公司',
  NEXT_PUBLIC_INQUIRY_PRIVACY_EMAIL: 'contact@inquiry.pnpline.cn',
  NEXT_PUBLIC_INQUIRY_PRIVACY_RECIPIENT_NOTICE:
    '网站管理员通过公司邮箱接收询价，并在中国内地处理。我们委托阿里云提供数据存储及邮件、短信通知服务。短信通知仅包含咨询类型和受理编号。询价信息不会传至境外，也不会由境外人员查阅。',
  NEXT_PUBLIC_INQUIRY_PRIVACY_RETENTION_NOTICE:
    '我们从最后一次咨询沟通之日起保留询价记录和相关邮件一年，期满后删除。若提交后没有进一步沟通，保留期限从提交之日起算。',
} : {};

const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build', '--turbopack'], {
  env: { ...process.env, ...inquiryEnv, PNPLINE_STATIC_EXPORT: '1' },
  stdio: 'inherit',
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;

if (live && result.status === 0) {
  const { readFileSync } = require('node:fs');
  const home = readFileSync('out/index.html', 'utf8');
  const privacy = readFileSync('out/privacy/index.html', 'utf8');
  if (!home.includes('提交询价') || home.includes('仅供预览') ||
      !Object.entries(inquiryEnv).every(([key, value]) => key.endsWith('_API_URL') || privacy.includes(value))) {
    throw new Error('Inquiry form or privacy notice is missing from the production export.');
  }
}

# docs 정리 조사 결과

조사일: 2026-11-27 Asia/Shanghai

대상: `F:/pnpline-landing/docs`의 파일 153개, 15,045,024 bytes (14.35 MiB). 파일 삭제·이동·원문 수정은 수행하지 않았다.

## 결론

바이트가 동일한 중복 ZIP 1개, 과거 검토 캡처/이슈 동기화 기록 70개를 정리 후보로 찾았다. 과거 기획·출처·개통 기록 72개는 현재 운영 문서에서 분리해 보관할 수 있다. 나머지 10개는 증빙·범위·원고·운영 관리 목적으로 유지하되 현행 상태 표기가 필요하다.

| 권고 | 개수 | bytes | MiB |
|---|---:|---:|---:|
| 유지 및 갱신 | 2 | 39,977 | 0.04 |
| 과거 자료 보관 | 72 | 4,994,864 | 4.76 |
| 유지 | 8 | 604,849 | 0.58 |
| 정리 후보 | 70 | 5,899,098 | 5.63 |
| 중복 삭제 후보 | 1 | 3,506,236 | 3.34 |

## 조사 기준과 범위

- 문서 목록·크기·해시·Markdown 본문/상태/참조를 조사했다. JSON은 구조와 적용/승인 상태를 확인했고 초기 Word 기획서는 본문을 추출해 확인했다. 상표 서류 3개는 이번 대화에서 이미 검토한 현행 증빙이다.
- PNG는 과거 검토 보고서와 파일 연결·기기별 캡처 묶음이라는 용도를 기준으로 분류했다. 68장 속 모든 화면을 다시 판독하거나 현행 사이트 문제 해결 여부를 전수 검증한 조사는 아니다.
- 현행 앱으로 사용하는 `output/pnpline-web-framer-zh-cn-v1`의 package.json, next.config.ts, build-static.cjs 및 코드/스크립트의 docs 참조를 점검했다. docs 내용을 런타임에 읽는 의존성은 찾지 못했다. 빌드·배포·외부 클라우드 재검증은 수행하지 않았다.
- 운영 경로 release-zh, 바이두 DNS 유지, 3개 기기 Lite/HQ와 브라우저 저장 구조는 이번 대화의 확정된 운영 문맥에 근거한다. 현재 로컬 미커밋 변경 사항은 수정하지 않았다.
- 오래된 문서를 현재 기준에서 제외할 수 있다는 판단과, 기록 자체가 가치 없다는 판단을 구분했다. 특히 규제·상표·결제 증빙, 사용자 승인 및 비용 기록은 사이트 완성만으로 폐기하지 않는다.

## 우선 정리 후보

| 대상 | 파일 수 | MiB | 이유 |
|---|---:|---:|---|
| `pnpline-critique-screens-20261102/` | 58 | 4.66 | 11월 2일 수정 전 데스크톱·태블릿·모바일 캡처 |
| `pnpline-critique-fixes-20261102/` | 10 | 0.76 | 동일 검토의 수정 후 캡처 |
| `plan/issue-61-brand-miniature-handoff.zip` | 1 | 3.34 | 해제본 5개 파일과 내용이 완전히 동일 |
| `mvp-issue-body-updates.json` | 1 | 0.19 | 적용 완료한 GitHub 이슈 변경 payload |
| `mvp-issue-sync-2026-10-31.json` | 1 | 0.02 | 동일 작업의 동기화·검증 로그 |

두 캡처 폴더를 정리하면 과거 UX 보고서의 스크린샷 링크는 끊어진다. 보고서에 “증거 이미지 정리됨”을 표시하거나 보고서와 이미지를 함께 별도 이력 저장소에 보관해야 한다. GitHub 변경 로그 역시 적용 이력 보존이 필요하면 삭제 대신 보관한다.

## 과거 자료로 분리할 묶음

- `plan/`의 나머지 7개 파일: 초기 #61/#63 미술·디자인 작업 지시서와 사용자 입력 이미지. ZIP 삭제와 입력 원본 삭제는 구분해야 한다.
- `wayfinder/` 13개: 제작 전 결정·티켓·콘셉트 이력. 기술 문서의 “프레임워크가 없다”, 티켓의 “Open/Blocked”는 당시 상태다. 기존 결정이 완료됐다는 이유로 모두 삭제하면 승인 근거도 사라진다.
- `pnpline-korea-source-content/` 28개: 한국어 사이트 추출본과 V3 원자료. 현재 운영 입력은 아니지만 서비스 설명의 출처다.
- `pnpline-china-source-content/pnpline-home-a-content-brief-v3.md`: V4로 대체된 원자료.
- `aliyun-provisioning/` 11개: 초기 개통·설정 캡처와 비용 추정. 특히 esa-payment-success.jpg는 결제 증거이므로 폐기 대상으로 묶지 않는다.
- 나머지 루트 과거 기획·디자인 문서는 아래 전수 목록에서 파일별 이유를 확인한다. 이미지 생성 예산 기록은 사용자 비용 승인 이력이므로 삭제보다 보관한다.

## 유지와 갱신

- `brand-and-trademark/` 3개는 현행 브랜드 사용허가서와 미국 상표등록증이므로 유지한다.
- `mvp-single-page-scope.md`, `mvp-page-disposition.json`은 CONTEXT.md와 PRODUCT.md의 범위 근거이므로 유지한다.
- 중국어 V4 원고·한국어 검토본·handoff 3개는 PRODUCT.md의 직접 참조다. 최근 SEO 수정은 app/content.ts, app/service-data.ts, app/faq-data.ts, app/site-data.ts 등 실제 소스를 기준으로 확인해야 한다.
- 배포 runbook은 필요한 문서이지만 처음부터 “실행 전 제안”이고 과거 앱 경로를 기준으로 한다. 현행 앱 경로, OSS release-zh, 업로드 절차, ESA 무효화/갱신, DNS, 문의 처리의 실제 연결 상태 및 복구 절차를 반영하는 갱신이 필요하다.
- generated-artifacts-policy는 렌더 파일·최종 Blender·Git 관리 정책이므로 유지하되 경로와 백업 브랜치를 점검한다.

## 이동·삭제 전에 정리할 참조

- `CONTEXT.md:7` → `docs/mvp-single-page-scope.md`.
- `PRODUCT.md:28,43` → V4 중국어 원고, MVP 범위와 처리표.
- `DESIGN.md:144` → 과거 디자인 방향·섹션 계획 문서. 파일 이동 시 이 루트 설명도 현행 앱 중심으로 정리해야 한다.
- `hero-section-video/concept-design/us-dispatch-campus-v001/README.md:28` → wayfinder의 미술 방향 티켓.
- docs 내부의 V4 handoff·초기 기획·UX 보고서들은 서로 상대 링크를 사용한다. 현재 경로의 문서만 임의로 옮기면 링크가 끊어진다. CSV는 삭제 실행 목록이 아니라 검토용 전수 분류표다.

## 중복 ZIP 확인

ZIP 내부의 아래 5개 파일과 실제 해제본을 바이트 단위로 비교해 모두 일치함을 확인했다.

- `issue-61-brand-miniature/INPUT-ASSETS.json` SHA256 `b77df66ff58d371d324370b8415b4f36e5412dd42f88146a809c85dc2f97f0a3`
- `issue-61-brand-miniature/README.md` SHA256 `38c682adef2d3ecb2dad7695bec56e92831adb0a4ab56939c6a0a4791491d6c6`
- `issue-61-brand-miniature/issue-61-codex-prompt.md` SHA256 `f898d67dbdcde123e510402a6fed2eb617754566cb6f88995b1acbdbaa0d1874`
- `issue-61-brand-miniature/references/PNP-LINE.webp` SHA256 `051a5181409ba202f6cbfe7d967582016413d57cf9c2b1a9665eaffe1a2a843c`
- `issue-61-brand-miniature/references/brand-miniature-style-b.png` SHA256 `e078a3e4ffdb9eaaa5f62ec5427037c3297c1a34ca3bcc8b91f0a7033d442221`

## 파일별 전수 목록

| 상대 경로 | 권고 | bytes | 판단 근거 |
|---|---|---:|---|
| `aliyun-oss-esa-fc-deployment-runbook.ko.md` | 유지 및 갱신 | 38,774 | 배포·장애복구 문서는 필요. 현재 본문은 실행 전 제안 및 과거 앱 경로를 기준으로 하므로 현행 release-zh 배포, 바이두 DNS 유지, ESA 갱신 및 영상 캐시 구조로 갱신 필요. |
| `aliyun-provisioning/cost-estimate.ko.md` | 과거 자료 보관 | 6,288 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-dns-verification-failed.jpg` | 과거 자료 보관 | 72,321 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-payment-success.jpg` | 과거 자료 보관 | 52,390 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-preview-origin-record.jpg` | 과거 자료 보관 | 87,388 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-preview-quote.jpg` | 과거 자료 보관 | 101,571 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-preview-rewrite-rules.jpg` | 과거 자료 보관 | 73,414 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/esa-private-origin-authorization.jpg` | 과거 자료 보관 | 63,625 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/oss-activation-terms.jpg` | 과거 자료 보관 | 36,939 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/oss-bucket-created.jpg` | 과거 자료 보관 | 67,802 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/oss-preview-final-upload.jpg` | 과거 자료 보관 | 88,133 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `aliyun-provisioning/resource-group.jpg` | 과거 자료 보관 | 78,156 | 11월 초기 개통·설정·비용 검토 기록. cost-estimate의 OSS/FC 미개통·버킷 미생성 설명은 현행 상태가 아님. 결제 성공 캡처 등 거래·설정 증거는 보관. |
| `brand-and-trademark/BrandAuthorizationLetter_Aliyun.docx` | 유지 | 22,622 | 현재 알리클라우드 ICP/바이두 브랜드 증빙 및 상표 권리 확인에 쓰는 서류. 웹사이트 개발 완료만으로 불필요해지지 않음. |
| `brand-and-trademark/BrandAuthorizationLetter_Baidu.docx` | 유지 | 22,563 | 현재 알리클라우드 ICP/바이두 브랜드 증빙 및 상표 권리 확인에 쓰는 서류. 웹사이트 개발 완료만으로 불필요해지지 않음. |
| `brand-and-trademark/PNPLINE_US_Trademark_Registration_Certificate_7105097.pdf` | 유지 | 501,497 | 현재 알리클라우드 ICP/바이두 브랜드 증빙 및 상표 권리 확인에 쓰는 서류. 웹사이트 개발 완료만으로 불필요해지지 않음. |
| `chinese-localization-content-inventory.md` | 과거 자료 보관 | 10,752 | 32페이지 콘텐츠 기획. 파일 첫머리에서 2페이지 MVP로 대체됐다고 명시. |
| `chinese-market-localization-seo-strategy.md` | 과거 자료 보관 | 12,726 | 초기 다중 페이지 SEO 전략. 후속 SEO 참고 가치는 있으나 현행 구현 명세로 사용하면 안 됨. |
| `generated-artifacts-policy.ko.md` | 유지 및 갱신 | 1,203 | 최종 Blender·렌더 산출물·Git 제외 관리 규칙. 과거 백업 브랜치와 파일 경로는 현재 사실에 맞춰 점검할 필요가 있음. |
| `mvp-issue-body-updates.json` | 정리 후보 | 197,258 | 2026-10-31 GitHub 이슈 본문 변경 payload 및 적용·검증 로그. JSON은 적용 완료 상태이며 런타임/빌드 입력으로 확인되지 않음. 이슈 변경 감사 이력이 필요하면 보관. |
| `mvp-issue-sync-2026-10-31.json` | 정리 후보 | 17,245 | 2026-10-31 GitHub 이슈 본문 변경 payload 및 적용·검증 로그. JSON은 적용 완료 상태이며 런타임/빌드 입력으로 확인되지 않음. 이슈 변경 감사 이력이 필요하면 보관. |
| `mvp-page-disposition.json` | 유지 | 11,607 | CONTEXT.md / PRODUCT.md의 범위 근거. 32개 원자료를 홈·개인정보로 통합/보류한 승인 기록. 최신 운영 사양 그 자체와는 구분. |
| `mvp-single-page-scope.md` | 유지 | 17,331 | CONTEXT.md / PRODUCT.md의 범위 근거. 32개 원자료를 홈·개인정보로 통합/보류한 승인 기록. 최신 운영 사양 그 자체와는 구분. |
| `plan/issue-61-brand-miniature/INPUT-ASSETS.json` | 과거 자료 보관 | 2,021 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/issue-61-brand-miniature/issue-61-codex-prompt.md` | 과거 자료 보관 | 49,054 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/issue-61-brand-miniature/README.md` | 과거 자료 보관 | 1,886 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/issue-61-brand-miniature/references/brand-miniature-style-b.png` | 과거 자료 보관 | 3,478,618 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/issue-61-brand-miniature/references/PNP-LINE.webp` | 과거 자료 보관 | 5,832 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/issue-61-brand-miniature-handoff.zip` | 중복 삭제 후보 | 3,506,236 | ZIP 내부 5개 파일이 해제된 plan/issue-61-brand-miniature/의 파일들과 바이트 단위로 모두 동일. 해제본을 보관하면 ZIP은 중복. |
| `plan/issue-61-codex-work-order.md` | 과거 자료 보관 | 22,343 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `plan/PNPLINE-issue-63-option-A-Codex-handoff.md` | 과거 자료 보관 | 37,935 | 9월 #61/#63 이미지·디자인 제작 지시서와 입력 패키지. 현행 운영에는 불필요하나 사용자 참조 이미지·미술 방향 이력이므로 일괄 폐기보다 보관 권고. |
| `pnpline-assets-interactions-2026-11-01.ko.md` | 과거 자료 보관 | 20,821 | landing-reference-v5 및 IMAGE 자리표시자 기준의 과거 에셋 계획. |
| `pnpline-china-source-content/pnpline-home-a-content-brief-v3.md` | 과거 자료 보관 | 43,514 | 문서 첫머리에 V4 통합 원고로 대체됐다고 명시. 운영 사실 확인·초기 원자료 이력 때문에 보관 권고. |
| `pnpline-china-source-content/pnpline-landing-mvp-copy-v4-handoff.md` | 유지 | 10,818 | V4 중국어 원고·한국어 검토본·인계 기준. PRODUCT.md에서 직접 기준으로 참조. 최신 SEO 수정은 app/*.ts에 있으므로 이 문서를 최신 운영 문안으로 오인하지 않도록 표기 정리 필요. |
| `pnpline-china-source-content/pnpline-landing-mvp-copy-v4.ko.md` | 유지 | 10,476 | V4 중국어 원고·한국어 검토본·인계 기준. PRODUCT.md에서 직접 기준으로 참조. 최신 SEO 수정은 app/*.ts에 있으므로 이 문서를 최신 운영 문안으로 오인하지 않도록 표기 정리 필요. |
| `pnpline-china-source-content/pnpline-landing-mvp-copy-v4.zh-CN.md` | 유지 | 7,935 | V4 중국어 원고·한국어 검토본·인계 기준. PRODUCT.md에서 직접 기준으로 참조. 최신 SEO 수정은 app/*.ts에 있으므로 이 문서를 최신 운영 문안으로 오인하지 않도록 표기 정리 필요. |
| `pnpline-cn-page-ia.md` | 과거 자료 보관 | 43,266 | 32페이지의 상세 IA 원자료. 현행 MVP 범위와 전수 대응표가 우선함. |
| `pnpline-cn-plan_1.docx` | 과거 자료 보관 | 44,975 | 2026년 9월 초기 사업·웹 기획. 10페이지 MVP와 다중 페이지 확장안을 담은 역사 자료. |
| `pnpline-cn-sitemap.md` | 과거 자료 보관 | 8,718 | 초기 기획 사이트맵. 실제 배포 sitemap.xml 및 현재 라우트 목록과 구분해야 함. |
| `pnpline-critique-fixes-20261102/desktop-customers.png` | 정리 후보 | 163,820 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/desktop-freight.png` | 정리 후보 | 102,013 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/mobile-freight.png` | 정리 후보 | 32,586 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/mobile-pricing.png` | 정리 후보 | 31,491 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/mobile-process.png` | 정리 후보 | 43,115 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/mobile-quote.png` | 정리 후보 | 42,778 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/navigation-desktop.png` | 정리 후보 | 184,582 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/navigation-mobile.png` | 정리 후보 | 34,908 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/tablet-customers.png` | 정리 후보 | 97,188 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-fixes-20261102/tablet-pricing.png` | 정리 후보 | 62,605 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d01-services.png` | 정리 후보 | 106,294 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d02-freight.png` | 정리 후보 | 90,071 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d03-fulfillment.png` | 정리 후보 | 119,058 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d04-returns.png` | 정리 후보 | 147,397 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d05-import.png` | 정리 후보 | 128,539 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d06-erp.png` | 정리 후보 | 138,794 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d07-customers.png` | 정리 후보 | 171,986 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d08-warehouse.png` | 정리 후보 | 185,600 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d09-systems.png` | 정리 후보 | 104,306 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d10-process.png` | 정리 후보 | 145,066 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d11-pricing.png` | 정리 후보 | 98,345 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d12-pricing-import.png` | 정리 후보 | 95,007 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d13-pricing-conditions.png` | 정리 후보 | 92,690 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d14-faq.png` | 정리 후보 | 101,505 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d15-quote-empty.png` | 정리 후보 | 133,880 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d16-footer.png` | 정리 후보 | 95,489 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d17-customer-heading.png` | 정리 후보 | 179,107 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d18-freight-compare.png` | 정리 후보 | 107,315 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d19-privacy.png` | 정리 후보 | 82,941 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d20-quote-preview.png` | 정리 후보 | 108,404 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d21-b2b-line.png` | 정리 후보 | 171,737 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d22-freight-conflict.png` | 정리 후보 | 101,243 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/d23-compare-opens-away.png` | 정리 후보 | 140,725 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m01-services.png` | 정리 후보 | 34,025 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m02-freight.png` | 정리 후보 | 34,923 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m03-outbound.png` | 정리 후보 | 42,755 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m04-import.png` | 정리 후보 | 44,302 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m05-connections.png` | 정리 후보 | 48,867 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m06-customers.png` | 정리 후보 | 47,143 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m07-warehouse.png` | 정리 후보 | 51,555 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m08-system-requirements.png` | 정리 후보 | 36,014 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m09-process.png` | 정리 후보 | 45,246 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m10-pricing.png` | 정리 후보 | 23,739 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m11-pricing-import.png` | 정리 후보 | 36,935 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m12-pricing-cond.png` | 정리 후보 | 43,975 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m13-faq.png` | 정리 후보 | 37,300 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m14-quote-top.png` | 정리 후보 | 35,757 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m15-quote-validation.png` | 정리 후보 | 45,054 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m16-footer.png` | 정리 후보 | 26,210 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m17-footer-distribution.png` | 정리 후보 | 37,349 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m18-faq-keyboard.png` | 정리 후보 | 39,583 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m19-freight-scrolled.png` | 정리 후보 | 40,425 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/m20-erp.png` | 정리 후보 | 45,450 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t01-quote.png` | 정리 후보 | 83,533 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t02-pricing-import.png` | 정리 후보 | 77,109 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t03-warehouse.png` | 정리 후보 | 118,990 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t04-customers.png` | 정리 후보 | 93,300 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t05-freight.png` | 정리 후보 | 67,763 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t06-faq.png` | 정리 후보 | 87,152 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t07-services.png` | 정리 후보 | 64,239 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t08-outbound.png` | 정리 후보 | 74,895 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t09-import.png` | 정리 후보 | 99,131 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t10-connections.png` | 정리 후보 | 94,538 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t11-system-requirements.png` | 정리 후보 | 72,713 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t12-process.png` | 정리 후보 | 96,415 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t13-pricing.png` | 정리 후보 | 74,088 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t14-pricing-conditions.png` | 정리 후보 | 80,191 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-critique-screens-20261102/t15-footer.png` | 정리 후보 | 63,346 | 과거 UX 검토 PNG 캡처. 운영 빌드 입력이 아니며 당시 회귀 증거가 필요하면 보고서와 외부 보관. 이미지 속 개별 문제의 현재 해결 여부를 뜻하지 않음. |
| `pnpline-design-direction-2026-11-01.ko.md` | 과거 자료 보관 | 22,299 | 과거 V5 디자인 정의. 루트 DESIGN.md에서 참조하므로 이동 시 링크 정리 필요. |
| `pnpline-generation-budget-2026-11-01.json` | 과거 자료 보관 | 2,456 | 과거 이미지 생성 예산·승인 기록. approved-reserved 잔여 상태가 있어 삭제·자동 초기화보다 이력 보관 권고. |
| `pnpline-impeccable-critique-2026-11-02.ko.md` | 과거 자료 보관 | 48,332 | 11월 2일 과거 앱 UX 검토와 후속 수정 기록. 미해결 문의 접수 항목의 이력도 있어 보고서 자체는 보관 권고. |
| `pnpline-impeccable-design-plan.md` | 과거 자료 보관 | 7,068 | 제작 전 디자인 제안. 이후 실제 구현이 생겼으므로 현재 운영 명세에서 제외 가능. |
| `pnpline-korea-source-content/pages/3PL.md` | 과거 자료 보관 | 12,337 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/about.md` | 과거 자료 보관 | 8,705 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/air.md` | 과거 자료 보관 | 11,436 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/amazon.md` | 과거 자료 보관 | 11,094 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/b2c-express.md` | 과거 자료 보관 | 11,900 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/blog.md` | 과거 자료 보관 | 3,443 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/customs-fda.md` | 과거 자료 보관 | 13,375 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/customs-fta.md` | 과거 자료 보관 | 10,261 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/customs-ior.md` | 과거 자료 보관 | 11,475 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/customs-tariff.md` | 과거 자료 보관 | 14,751 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/customs.md` | 과거 자료 보관 | 11,502 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/d2c.md` | 과거 자료 보관 | 11,768 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/home.md` | 과거 자료 보관 | 9,294 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/ocean.md` | 과거 자료 보관 | 7,061 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/pnpline-home-a-content-brief-v3.md` | 과거 자료 보관 | 42,127 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/privacy.md` | 과거 자료 보관 | 11,736 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/quote.md` | 과거 자료 보관 | 9,009 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/retail.md` | 과거 자료 보관 | 11,633 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/returns-recovery.md` | 과거 자료 보관 | 8,942 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/shopify.md` | 과거 자료 보관 | 10,670 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/support.md` | 과거 자료 보관 | 31,900 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/system-air.md` | 과거 자료 보관 | 5,244 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/system-ocean.md` | 과거 자료 보관 | 5,441 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/system-wms.md` | 과거 자료 보관 | 5,253 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/system.md` | 과거 자료 보관 | 3,967 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/tiktok.md` | 과거 자료 보관 | 11,177 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/pages/transport.md` | 과거 자료 보관 | 6,447 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-korea-source-content/README.md` | 과거 자료 보관 | 4,274 | 한국어 원사이트의 9월 추출본/과거 V3 원고. 실행 의존성은 없지만 서비스 설명의 출처와 향후 콘텐츠 확장 자료이므로 삭제보다 보관. |
| `pnpline-single-page-section-plan-2026-11-01.ko.md` | 과거 자료 보관 | 26,174 | landing-reference-v5의 섹션 계획. 루트 DESIGN.md에서 참조하므로 이동 시 링크 정리 필요. |
| `pnpline-v4-body-ux-writing-2026-11-02.ko.md` | 과거 자료 보관 | 5,428 | 과거 영문 앱 및 localhost:3091 기준 UX 문구 점검. 현행 중문 앱의 최신 본문 기준이 아님. |
| `wayfinder/design-system-v1.md` | 과거 자료 보관 | 11,058 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/pnpline-cn-map.md` | 과거 자료 보관 | 10,844 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/scroll-world-concept-v1.md` | 과거 자료 보관 | 12,288 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/brand-and-visual-evidence.md` | 과거 자료 보관 | 1,029 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/content-and-evidence-approval.md` | 과거 자료 보관 | 2,484 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/production-spec-scope.md` | 과거 자료 보관 | 830 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/release-and-home-experience.md` | 과거 자료 보관 | 866 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/scroll-world-art-direction.md` | 과거 자료 보관 | 1,058 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/scroll-world-camera-and-journey.md` | 과거 자료 보관 | 1,077 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/scroll-world-concept-key-visual-and-style-guide.md` | 과거 자료 보관 | 3,716 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/scroll-world-media-delivery-spec.md` | 과거 자료 보관 | 2,099 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/scroll-world-mobile-and-budget.md` | 과거 자료 보관 | 1,108 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |
| `wayfinder/tickets/technical-delivery-architecture.md` | 과거 자료 보관 | 7,940 | 제작 전 의사결정·티켓·콘셉트 명세. 일부 Open/Blocked/In progress 표기 및 프레임워크 미확정 설명은 과거 상태. 제작 승인 근거는 보존하고 현재 운영 기준에서 제외. |

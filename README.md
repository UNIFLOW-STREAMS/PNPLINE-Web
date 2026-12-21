<!-- Generated from output/pnpline-web-framer-zh-cn-v1/README.md. Edit the source instead. -->

# PNPLINE 중국어 간체 홈페이지

## 시작하기 전

Windows PowerShell 기준입니다. 처음에는 **1-A**, 이미 복제했다면 **1-B**를 진행한 뒤 2단계부터 순서대로 따라 하세요. 로컬에서 화면만 확인하려면 2단계에서 마치면 됩니다.

- [Git for Windows](https://git-scm.com/downloads/win)와 [Node.js](https://nodejs.org/en/download) LTS를 설치하고 PowerShell을 다시 여세요. Node.js 20.9.0 이상이 필요합니다. Windows에서 Node.js 22.23.5와 npm 11.1.0으로 검증했습니다.
- [Google Chrome](https://www.google.com/chrome/)을 설치하세요. 정적 파일 검사에 사용합니다.
- [GitHub 저장소](https://github.com/UNIFLOW-STREAMS/PNPLINE-Web)가 보이는지 확인하세요. 비공개 저장소이므로 열리지 않으면 관리자에게 읽기 권한을 요청하세요.
- 운영 배포에는 Aliyun의 `pnpline-web-prod` 버킷 조회·다운로드·업로드·덮어쓰기 권한과 `pnpline.cn`의 ESA 캐시 갱신·기록 조회 권한이 필요합니다.

아래 명령에서 각각 버전 번호가 나오면 준비가 끝났습니다.

```powershell
git --version
node --version
npm --version
```

## 1-A. 처음 설치할 때

소스 코드를 보관할 상위 폴더에서 PowerShell을 여세요. 인증 창이 나오면 저장소 접근 권한이 있는 GitHub 계정으로 로그인하세요.

```powershell
git clone --depth 1 --branch main https://github.com/UNIFLOW-STREAMS/PNPLINE-Web.git
Set-Location .\PNPLINE-Web
```

복제가 완료되면 **2단계**로 이동하세요. 같은 이름의 폴더가 이미 있으면 삭제하지 말고 기존 작업 폴더인지 확인하세요.

## 1-B. 기존 저장소에서 다시 배포할 때

기존 `PNPLINE-Web` 폴더에서 PowerShell을 열고 개발 서버가 실행 중이면 해당 터미널에서 `Ctrl+C`로 종료하세요.

```powershell
git status -sb
```

첫 줄이 `main` 브랜치이고 로컬 변경 파일이나 앞선 커밋(`ahead`)이 없는지 확인하세요. 다른 브랜치이거나 작업 내용이 남아 있다면 담당자와 확인한 뒤 진행하세요.

```powershell
git pull --ff-only origin main
git log -1 --oneline
```

업데이트가 실패하거나 최신 커밋이 배포 대상과 다르면 배포를 중단하세요. 배포할 커밋 번호를 기록해 두세요.

## 2. 작업 폴더로 이동하고 로컬에서 확인하기

저장소 최상위 폴더 `PNPLINE-Web`에서 다음 명령을 실행하세요. 이미 홈페이지 작업 폴더에 있다면 `Get-Location`만 실행하세요.

```powershell
Set-Location .\output\pnpline-web-framer-zh-cn-v1
Get-Location
```

경로가 `\output\pnpline-web-framer-zh-cn-v1`로 끝나야 합니다. **이후 모든 npm 명령과 SEO 검사는 이 폴더에서 실행하세요.** 새 터미널을 열 때도 경로를 확인하세요.

```powershell
npm ci
npm run dev
```

브라우저에서 [로컬 홈페이지](http://127.0.0.1:3213/)를 여세요. 소스 파일을 수정하면 화면에 변경 사항이 반영됩니다. 서버를 종료하려면 터미널에서 `Ctrl+C`를 누르세요.

처음 설치할 때와 `package-lock.json`이 바뀌었을 때만 `npm ci`를 실행하면 됩니다.

## 3. Aliyun 배포용 파일 만들기

개발 서버를 종료한 뒤 같은 작업 폴더에서 타입 검사를 실행하세요. 명령이 실패하면 오류를 해결한 뒤 다음 단계로 진행하세요.

```powershell
npm run typecheck
```

### Aliyun OSS용 빌드

```powershell
$env:SITE_URL = 'https://pnpline.cn'
$env:SITE_INDEXING = 'allow'
npm run build:static
```

빌드가 끝나면 작업 폴더 안의 `out/`에 홈페이지(`/`), 개인정보 처리방침(`/privacy/`), `robots.txt`, `sitemap.xml` 등이 생성됩니다. 이 명령으로는 운영 사이트에 파일이 올라가지 않습니다.

- `SITE_URL`은 검색엔진에 알릴 대표 주소와 구조화 데이터에 사용합니다. 경로 없이 도메인까지 입력하세요.
- `SITE_INDEXING`은 운영용이면 `allow`, 검색 결과에 노출되면 안 되는 검토용이면 `block`으로 설정하세요. 정적 빌드의 기본값은 `block`입니다. 설정을 바꾸면 다시 빌드해야 합니다.

## 4. 배포 전 검사

빌드에 성공한 뒤 아래 명령으로 검색 설정과 페이지 내용을 검사하세요. Chrome 설치 경로가 다르면 첫 줄을 수정하세요. 검토용 빌드를 검사할 때는 두 번째 줄의 `allow`를 `block`으로 바꾸세요.

```powershell
$env:PNPLINE_BROWSER_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
node scripts/check-static-seo.cjs allow https://pnpline.cn
```

검사 결과에 `mode: 'allow'`와 `https://pnpline.cn/`, `https://pnpline.cn/privacy/`가 나오고 오류 없이 끝나야 합니다. `block`이 나오거나 검사가 실패하면 업로드하지 마세요. 아래 명령으로 업로드할 폴더를 엽니다.

```powershell
explorer.exe .\out
```

## 5. Aliyun OSS에 업로드하기

1. [OSS 콘솔](https://oss.console.aliyun.com/)에서 **Bucket 列表 → pnpline-web-prod → 文件列表 → release-zh/** 순서로 엽니다. 리전은 상하이(华东2)입니다.
2. **덮어쓰기 전**에 기존 `release-zh/`의 파일과 하위 폴더를 같은 구조로 내려받아 날짜별 백업 폴더에 보관하세요. 파일이 많으면 OSS Browser를 사용하세요. 백업은 빌드할 때 바뀌는 `out/` 밖에 두고, `index.html`과 `_next/` 등이 있는지 확인하세요. 백업을 확보하지 못하면 중단하세요.
3. **上传文件 → 当前目录**를 선택하세요. PC의 `output/pnpline-web-framer-zh-cn-v1/out/` **안에 있는 항목**을 아래 순서대로 올리세요. 폴더는 **扫描文件夹**, 파일은 **扫描文件**로 선택합니다. 각 묶음의 대상 경로를 확인하고 **上传文件**를 눌러 전송하세요. 같은 경로의 배포 파일만 덮어쓰고, 기존 해시 파일은 삭제하지 마세요.

| 순서 | 올릴 항목 | 확인할 사항 |
|---|---|---|
| 1 | `_next/`, `assets/`, `fonts/`, `hero-hq-worker.js` | 이전 페이지가 참조하는 정적 파일도 유지 |
| 2 | 경로별 `.txt`, `robots.txt`, `sitemap.xml` 및 기타 생성 파일 | `privacy/`, `404/`, `_not-found/` 등 하위 경로 유지 |
| 3 | 하위 페이지 HTML, `404.html`, 마지막으로 루트 `index.html` | 첫 화면의 최종 경로는 `release-zh/index.html` |

하위 폴더에 파일을 개별 업로드할 때는 OSS에서도 같은 하위 폴더를 먼저 여세요. `release-zh/out/index.html`이나 `release-zh/release-zh/index.html`로 표시되면 경로를 바로잡으세요. 소스, ZIP, 환경 변수 파일은 올리지 마세요.

각 단계에서 **任务列表**의 **上传中**과 **上传失败**가 모두 0이고 **上传成功** 수가 선택한 파일 수와 일치해야 합니다. 실패한 파일은 다시 올린 후 다음 단계로 넘어가세요.

## 6. ESA 캐시 갱신하기

[ESA 콘솔](https://esa.console.aliyun.com/)에서 **站点管理 → pnpline.cn → 缓存 → 刷新缓存**으로 이동하세요. 갱신 유형으로 **URL**을 선택하고 아래 기본 주소를 한 줄에 하나씩 붙여넣으세요.

```text
https://pnpline.cn/
https://pnpline.cn/index.html
https://pnpline.cn/index.txt
https://pnpline.cn/privacy/
https://pnpline.cn/privacy/index.html
https://pnpline.cn/privacy/index.txt
https://pnpline.cn/robots.txt
https://pnpline.cn/sitemap.xml
https://pnpline.cn/404.html
https://pnpline.cn/hero-hq-worker.js
```

**전체 배포 시**에는 아래 PowerShell 명령으로 위 기본 주소를 포함해 이번 `out/`에 생성된 모든 HTML·TXT·XML 주소와 워커 주소를 클립보드에 복사할 수 있습니다. 위 목록 대신 붙여넣으세요.

```powershell
$root = (Resolve-Path .\out).Path
$urls = @('https://pnpline.cn/', 'https://pnpline.cn/privacy/', 'https://pnpline.cn/hero-hq-worker.js')
$urls += Get-ChildItem .\out -Recurse -File |
    Where-Object { $_.Extension -in '.html', '.txt', '.xml' -and $_.FullName -notlike "$root\fonts\*" -and $_.FullName -notlike "$root\assets\*" } |
    ForEach-Object { 'https://pnpline.cn/' + $_.FullName.Substring($root.Length + 1).Replace('\', '/') }
$urls | Sort-Object -Unique | Set-Clipboard
```

같은 주소로 교체한 이미지·영상·글꼴 등이 있으면 해당 공개 URL도 추가하세요. OSS의 `release-zh/`는 공개 주소에 넣지 않습니다. **提交**를 누른 뒤 **刷新记录**에서 이번 제출 시각과 각 주소의 **完成 / 100%**를 확인하세요. 실패한 주소는 사유를 확인하고 다시 제출하세요.

## 7. 운영 확인과 복구

시크릿 창에서 다음 항목을 확인하세요. 캐시 갱신이 끝난 뒤에도 이전 문구가 보이면 먼저 OSS의 대상 경로와 갱신한 주소를 대조하세요.

- [홈페이지](https://pnpline.cn/)에서 이번 변경 문구가 보이고 PC와 모바일에서 배경 영상·이미지·메뉴·FAQ가 정상 작동하는지 확인합니다.
- [개인정보 처리방침](https://pnpline.cn/privacy/)을 직접 열고 새로고침해도 오류가 없는지 확인합니다.
- [사이트맵](https://pnpline.cn/sitemap.xml)에 홈과 개인정보 주소가 있고 [robots.txt](https://pnpline.cn/robots.txt)에 `Allow: /`와 사이트맵 주소가 있는지 확인합니다.
- 견적 폼은 아래의 ‘견적 문의가 전송되는 조건’을 확인하세요. 운영 점검 중에는 실제 고객 정보를 입력하거나 전송하지 마세요.

**복구가 필요하면** 추가 업로드를 멈추고 5단계 백업에서 덮어쓴 파일을 원래 경로로 복원하세요. 정적 파일과 데이터부터 복원하고 홈 `index.html`을 마지막에 올리세요. 복원한 URL에 대해 6단계 캐시 갱신과 7단계 운영 확인을 반복하세요. 배포·복구 시각, 커밋 번호와 실패한 주소를 기록하세요.

## 선택 사항 · Next.js 서버로 빌드 결과 확인하기

이 단계는 Aliyun OSS 배포에 필요하지 않습니다. OSS에는 3단계에서 생성한 `out/`의 내용만 올리세요.

로컬에서 Next.js 서버를 직접 실행하려면 아래 명령을 사용하세요. `npm run build`가 성공하면 `npm start`로 `.next-air/`의 빌드 결과를 [로컬 홈페이지](http://127.0.0.1:3213/)에서 확인할 수 있습니다.

```powershell
$env:SITE_INDEXING = 'block'
npm run build
npm start
```

PowerShell 환경 변수는 현재 터미널에 남습니다. 같은 터미널에서 운영용 정적 파일을 다시 만들 때는 `SITE_INDEXING`을 `allow`로 설정하세요.

## 최근 변경 사항

- **서비스 안내**　첫 화면에서 단건 주문 출고와 Amazon FBA 재고 보충의 차이를 설명합니다. 반품·검수·라벨 교체 절차와 견적에 필요한 정보도 정리했습니다.
- **미국 창고**　Carson과 Katy의 위치, 면적, 주요 업무를 각각의 카드에 표시합니다. 모바일과 태블릿에서는 두 창고 카드와 분산 출고 안내를 각각 접고 펼 수 있습니다. 데스크톱에서는 세 카드가 모두 펼쳐집니다. 모든 화면 크기에서 스크롤할 때 카드가 나타나는 효과를 적용했습니다.
- **검색 최적화**　본사 키워드 109개 중 106개를 반영했습니다. 이 중 제공 여부나 조건이 확정되지 않은 10개는 고객이 사전에 문의할 수 있도록 안내했습니다. 나머지 3개는 적용 대상에서 제외했습니다.
- **구조화 데이터**　검색엔진이 서비스 4개와 자주 묻는 질문 24개를 파악할 수 있도록 페이지에 JSON-LD를 넣었습니다.
- **보안 업데이트**　Next.js를 16.4.6으로 업데이트했습니다.

## 견적 문의가 전송되는 조건

기본 설정에서는 견적 문의 폼에 내용을 입력하고 오류를 확인할 수 있습니다. **문의 내용은 서버로 전송되지 않습니다.** 초안은 현재 브라우저 탭의 세션 저장소에만 남습니다. 자주 묻는 질문의 이메일 링크를 누르면 메일 작성 창이 열리며, 사용자가 직접 보내야 합니다.

실제 접수를 시작하려면 [.env.example](output/pnpline-web-framer-zh-cn-v1/.env.example)을 참고해 `NEXT_PUBLIC_INQUIRY_API_URL`에 HTTPS 접수 주소를 입력하고 동의 문서 버전과 개인정보 처리 안내 항목을 설정한 뒤 다시 빌드하세요. `NEXT_PUBLIC_`으로 시작하는 값은 브라우저에 공개되므로 비밀번호나 비밀 키를 넣지 마세요. 서버 설정은 [문의 접수 함수 코드](functions/inquiry/aliyun.cjs)를 참고하세요.

## 수정할 파일 찾기

| 수정할 내용 | 주요 파일 |
| --- | --- |
| 화면 구성과 카드 배치 | [air-landing.tsx](output/pnpline-web-framer-zh-cn-v1/app/air-landing.tsx), [responsive-cards.css](output/pnpline-web-framer-zh-cn-v1/app/responsive-cards.css) |
| 홈페이지 문구와 서비스 설명 | [content.ts](output/pnpline-web-framer-zh-cn-v1/app/content.ts), [service-data.ts](output/pnpline-web-framer-zh-cn-v1/app/service-data.ts) |
| 자주 묻는 질문 | [faq-data.ts](output/pnpline-web-framer-zh-cn-v1/app/faq-data.ts) |
| 검색 설정과 구조화 데이터 | [site-data.ts](output/pnpline-web-framer-zh-cn-v1/app/site-data.ts), [page.tsx](output/pnpline-web-framer-zh-cn-v1/app/page.tsx), [structured-data.ts](output/pnpline-web-framer-zh-cn-v1/app/structured-data.ts) |
| 검색 로봇 안내와 사이트맵 | [robots.ts](output/pnpline-web-framer-zh-cn-v1/app/robots.ts), [sitemap.ts](output/pnpline-web-framer-zh-cn-v1/app/sitemap.ts) |
| 견적 문의 폼과 접수 설정 | [quote-inquiry.tsx](output/pnpline-web-framer-zh-cn-v1/app/quote-inquiry.tsx), [inquiry-config.ts](output/pnpline-web-framer-zh-cn-v1/app/inquiry-config.ts) |

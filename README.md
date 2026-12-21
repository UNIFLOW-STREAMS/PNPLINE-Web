<!-- Generated from output/pnpline-web-framer-zh-cn-v1/README.md. Edit the source instead. -->

# PNPLINE 중국어 간체 홈페이지

## 내 컴퓨터에서 실행하기

Node.js 20.9.0 이상과 npm이 필요합니다. 아래 명령은 Windows PowerShell 기준입니다.

### 1. 홈페이지 작업 폴더로 이동하기

이 안내서의 모든 `npm` 명령과 SEO 검사 명령은 **`output/pnpline-web-framer-zh-cn-v1`** 폴더에서 실행하세요.

GitHub에서 복제한 저장소의 최상위 폴더(기본 이름 `PNPLINE-Web`)에서 PowerShell을 열고 다음 명령을 한 번 실행하세요. 이미 홈페이지 작업 폴더에 있다면 2단계로 넘어가세요.

```powershell
Set-Location .\output\pnpline-web-framer-zh-cn-v1
```

새 터미널을 열었다면 `Get-Location`으로 현재 경로가 `\output\pnpline-web-framer-zh-cn-v1`로 끝나는지 확인하세요.

### 2. 패키지 설치 및 개발 서버 실행하기

```powershell
npm ci
npm run dev
```

브라우저에서 [로컬 홈페이지](http://127.0.0.1:3213/)를 여세요. 소스 파일을 수정하면 화면에 변경 사항이 반영됩니다. 서버를 종료하려면 터미널에서 `Ctrl+C`를 누르세요.

처음 설치할 때와 `package-lock.json`이 바뀌었을 때만 `npm ci`를 실행하면 됩니다.

## 빌드와 검증

개발 서버를 종료한 뒤 같은 작업 폴더에서 `npm run typecheck`로 타입 오류를 확인하세요. 운영 환경과 같은 정적 파일을 만들려면 **Aliyun OSS용 빌드**를 사용하세요.

### Aliyun OSS용 빌드

```powershell
$env:SITE_URL = 'https://pnpline.cn'
$env:SITE_INDEXING = 'allow'
npm run build:static
```

빌드가 끝나면 작업 폴더 안의 `out/`에 홈페이지(`/`), 개인정보 처리방침(`/privacy/`), `robots.txt`, `sitemap.xml` 등이 생성됩니다. 이 명령으로는 운영 사이트에 파일이 올라가지 않습니다.

- `SITE_URL`은 검색엔진에 알릴 대표 주소와 구조화 데이터에 사용합니다. 경로 없이 도메인까지 입력하세요.
- `SITE_INDEXING`은 운영용이면 `allow`, 검색 결과에 노출되면 안 되는 검토용이면 `block`으로 설정하세요. 정적 빌드의 기본값은 `block`입니다. 설정을 바꾸면 다시 빌드해야 합니다.

빌드에 성공한 뒤 아래 명령으로 검색 설정과 페이지 내용을 검사하세요. Chrome 설치 경로가 다르면 첫 줄을 수정하세요. 검토용 빌드를 검사할 때는 두 번째 줄의 `allow`를 `block`으로 바꾸세요.

```powershell
$env:PNPLINE_BROWSER_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
node scripts/check-static-seo.cjs allow https://pnpline.cn
```

### Aliyun에 업로드하기

업로드할 파일은 저장소 최상위 폴더를 기준으로 `output/pnpline-web-framer-zh-cn-v1/out/`에 있습니다.

OSS와 ESA를 관리할 권한이 있는 계정으로 로그인하세요. 운영 사이트에 올리기 전에 위의 검사 결과에 `allow`가 표시되는지 확인하세요.

1. OSS 콘솔에서 `pnpline-web-prod` 버킷의 `release-zh/` 폴더를 엽니다. 기존 파일을 별도로 백업해 두세요.
2. **`out/` 안의 파일과 하위 폴더만** 같은 구조로 올리세요. 업로드 후 첫 화면 파일의 경로는 `release-zh/index.html`이어야 합니다. ZIP 파일, 소스 코드, 환경 변수 파일은 올리지 마세요.
3. `_next/`, `assets/`, `fonts/` 등 정적 파일을 먼저 올립니다. 이전 버전의 정적 파일은 유지하세요. 이어서 경로별 데이터 파일(`.txt` 포함), `robots.txt`, `sitemap.xml`을 올리고 마지막으로 `privacy/index.html`, `404.html`, `index.html` 등 HTML 파일을 교체하세요.
4. ESA 콘솔에서 `pnpline.cn`을 선택하고 캐시 갱신 메뉴에서 변경한 URL을 갱신하세요. 홈페이지, 개인정보 처리방침, 사이트맵, robots.txt와 주소가 그대로인 교체 파일을 포함하세요.
5. 시크릿 창에서 [홈페이지](https://pnpline.cn/), [개인정보 처리방침](https://pnpline.cn/privacy/), [사이트맵](https://pnpline.cn/sitemap.xml), [robots.txt](https://pnpline.cn/robots.txt)를 확인하세요. 화면이나 기능에 문제가 생기면 백업한 파일을 복원하고 해당 주소의 캐시를 다시 갱신하세요.

### Next.js 서버로 빌드 결과 확인하기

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

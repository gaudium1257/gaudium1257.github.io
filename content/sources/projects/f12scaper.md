# F12scaper 팩트시트

- 갱신일: 2026-12-27 / 기준 커밋: `c011d96` (`origin/main` `a5ddd58`과 내용 같음)
- 조사일: 2026-11-26
- 저장소: https://github.com/KWEB-unstructured/F12scaper (공개, 링크 사용 승인) / 기준 커밋: `85cbfb3` (`origin/main`, Production), 로컬 `dev/gaudium1257` `5ae7350`
- 내 git 신원: `gaudium1257` (같은 이메일의 다른 작성자 이름 1개 포함. 이메일은 이 문서에 적지 않음)

상태 표시: ✅ 확인됨(근거) / 🟡 사용자 확인 필요 / ❓ 확인 불가

## 1. 개요

- 한 줄 소개: 브라우저 개발자 도구로 푸는 웹 방탈출 게임 ✅ (README.md:3)
- 무엇을, 누구를 위해: 개발자 도구 기능을 써야 풀리는 8단계 퍼즐. 대상은 웹 개발을 막 배우는 대학생(1차)과 퍼즐을 좋아하는 개발자·스터디 운영자(2차) ✅ (docs/spec.md:4-6)
- 맥락: KWEB 학회에서 진행하는 웹 개발 프로젝트 ✅ (사용자 답변)

## 2. 기간·팀

- 기간: 2026-11 ~ 2026-12 (첫 커밋 `f738102` 2026-11-03, 마지막 커밋 `c011d96` 2026-12-21, 종료는 사용자 답변) ✅ (갱신 2026-12-27)
- 커밋(참고용): 병합을 뺀 전체 61개 중 내 커밋 26개 ✅ (`git log origin/main --no-merges`) (갱신 2026-12-27)
- 팀 인원·내 역할: 3명, 백엔드·배포 리드 ✅ (CLAUDE.md "담당", prompts/kim-backend.md:1, 사용자 답변). 팀원 이름·GitHub ID 비공개
- AI 도구: Claude Code ✅ (내 커밋 26개 중 22개에 `Co-Authored-By: Claude` 트레일러, 사용자 답변) (갱신 2026-12-27)

## 3. 내가 한 일

모두 ✅ (git 작성자 기록 + 사용자 확인)

1. Vite·Vercel Functions·Supabase 프로젝트 뼈대, 팀 작업 규칙(CLAUDE.md), 팀원별 Claude Code 작업 프롬프트 (`d6c1e49`)
2. API 요청·응답 명세 작성과 관리 (docs/contracts.md, `3341ed7` `0ecb501` `be37311`)
3. 세션 시작 API와 닉네임 검증(길이·비속어·보이지 않는 문자) (api/start.js, api/_lib/profanity.js, `cbf6903`)
4. 최종 키 검증 API와 PL/pgSQL 함수 `finish_session`(지금은 `finish_session_v2`): 멱등 처리, 오답 50회 제한, 행 잠금, 기록 저장과 랭킹 추가를 한 트랜잭션으로 처리 (api/verify.js:76, supabase/migrations/002_finish_session.sql, 004_anti_tamper.sql:85, `3526f12` `e524905` `db43880`) (갱신 2026-12-27)
5. 랭킹 API, 같은 기록은 같은 순위 (api/ranking.js)
6. DB 스키마, RLS, 함수 실행 권한 회수 (supabase/schema.sql, migrations/002)
7. 5·8단계 퍼즐의 서버 API와 화면 (api/stage5.js, src/stages/stage5.js, src/stages/stage8.js, `2c23903` `69e155c` `1b34c18`)
8. Vercel 런타임을 흉내 내는 로컬 개발용 Vite API 플러그인 (vite.config.js, `d6c1e49` `38f8b4c` `e524905`)
9. Vercel 배포 설정(서울 리전, 매일 Cron, rewrite), 배포·운영·호환성 문서, 기록 분석·정리 SQL (vercel.json, docs/deploy.md, docs/operations.md, docs/compat-checklist.md, supabase/queries/, `0ecb501` `03666cb`)
10. 요청 필드 이름이 바뀌면 플레이어가 입력한 키를 덮어쓸 수 있던 팀원 담당 코드를 예방 차원에서 수정 (`6a003d3`, PR #17) (갱신 2026-12-27)
11. 힌트를 서버가 하나씩 내주고 사용 개수를 DB에 기록하는 API 구현 (api/hint.js:21, migrations/004 `record_hint`, `db43880`) (갱신 2026-12-27)
12. 브라우저의 진행 상황을 서버 기록과 대조해 조작을 찾는 API와 DB 함수 구현 (api/progress.js:18, migrations/004 `check_progress`, `db43880` `5b3516a`) (갱신 2026-12-27)
13. 별점과 의견을 받는 피드백 화면·API·DB 테이블 구현 (src/ui/feedback.js, api/feedback.js:55, migrations/003, `fb20944`) (갱신 2026-12-27)
14. IP 원문을 저장하지 않는 IP별 요청 횟수 제한 구현 (api/_lib/rate-limit.js:22-23, migrations/005, `5b3516a`, 005 실행은 사용자 답변) (갱신 2026-12-27)
15. 조작이 확인됐을 때 나오는 게임오버 화면과 시간선 연출 구현 (src/ui/time-loop.js, src/screens/gameover.js, `db43880`) (갱신 2026-12-27)
16. 색·글자·간격을 모은 CSS 디자인 토큰과 디자인 시스템 문서 작성 (src/styles/tokens.css, docs/design-system.md, `db43880`) (갱신 2026-12-27)

## 4. 핵심 기능 (구현 확인된 것만, 팀 전체)

- 개발자 도구 퍼즐 8단계 ✅ (src/stages/stage1~8.js)
- 프롤로그와 단계 사이 이야기 장면 ✅ (src/screens/prologue.js, src/ui/interlude.js)
- 단계별 힌트 3개와 시간 감점 ✅ (src/core/rules.js)
- 서버 시각 기준 기록, 상위 50명 랭킹, 노힌트 표시 ✅ (migrations/002, api/ranking.js, src/screens/ranking.js:59) (갱신 2026-12-27)
- 정답 확인: 1~7단계 입력은 해시로 비교, 최종 키는 서버 환경변수에만 ✅ (src/core/hash.js, api/verify.js:51) (갱신 2026-12-27)
- 진행 저장(localStorage)과 사본(sessionStorage, 메모리)에서 복구 ✅ (src/core/state.js, src/core/keep.js) (갱신 2026-12-27)
- 비정상적으로 빠른 기록은 랭킹에서 제외 ✅ (api/verify.js:71,80) (갱신 2026-12-27)
- 조작 검사: 시작 시각·세션을 바꾸면 게임오버, 단계만 고치면 원래 단계로 복귀 ✅ (api/progress.js, migrations/004) (갱신 2026-12-27)
- 효과음과 배경음악 ✅ (src/ui/sound.js, src/ui/music.js. 팀원 작업) (갱신 2026-12-27)
- 의견 보내기: 별점과 의견 ✅ (src/ui/feedback.js, api/feedback.js) (갱신 2026-12-27)
- 클리어 기록 공유: 기록과 주소를 클립보드에 복사 ✅ (src/screens/clear.js:239-254. 팀원 작업, JSON에는 넣지 않음) (갱신 2026-12-27)

## 5. 구조

- Vanilla JavaScript 클라이언트 → Vercel Functions(서울 `icn1`) → Supabase PostgreSQL(서버 전용 키, RPC 호출) ✅ (src/core/api.js, vercel.json, api/_lib/supabase.js) (갱신 2026-12-27)
- 최종 제출: `check_progress`로 진행 상황을 먼저 대조한 뒤, `finish_session_v2`가 기록 저장과 랭킹 추가를 한 트랜잭션으로 처리 ✅ (api/verify.js:75-76) (갱신 2026-12-27)
- 점수 규칙 파일을 브라우저와 서버가 같이 import ✅ (src/core/rules.js, api/verify.js)

## 6. 기술 스택 (실사용 확인)

| 분류     | 기술             | 근거                                                                                                                      |
| -------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| language | JavaScript       | src/, api/ (ES 모듈, JSDoc)                                                                                               |
| language | SQL              | supabase/schema.sql, migrations/002~005 (PL/pgSQL), supabase/queries/ (갱신 2026-12-27)                                   |
| frontend | HTML             | index.html, 퍼즐 마크업                                                                                                   |
| frontend | CSS              | src/styles/                                                                                                               |
| frontend | Web Audio API    | src/ui/sound.js:26, src/ui/music.js (갱신 2026-12-27)                                                                     |
| backend  | Vercel Functions | api/*.js                                                                                                                  |
| backend  | Node.js          | `createHmac` (api/_lib/rate-limit.js:22), `Buffer` (api/_lib/http.js:25). `randomUUID`는 mock 모드 전용 (갱신 2026-12-27) |
| database | Supabase         | api/_lib/supabase.js (`@supabase/supabase-js` import)                                                                     |
| database | PostgreSQL       | supabase/schema.sql, migrations/002                                                                                       |
| infra    | Vercel           | vercel.json (regions, rewrites, crons)                                                                                    |
| tooling  | Vite             | vite.config.js, package.json                                                                                              |

## 7. 현재 상태·배포

- 개발 상태: 완료 ✅ (사용자 답변. 남아 있던 8단계 조합 규칙은 `d3cda68`에서 정해짐) (갱신 2026-12-27)
- 배포: Vercel / https://f12scaper.vercel.app / 2026-11-26, 2026-12-27 접속 확인 ✅ (갱신 2026-12-27)
  - `/` 200, `/api/ranking` 200(mock 아님 → 실제 DB 연결)
  - 2026-12-27: `/` 200, `/api/ranking` 200, 빈 요청에 hint·progress·feedback이 400으로 응답 (갱신 2026-12-27)
- 자체 점검: `node scripts/selftest.mjs` 25개 항목 모두 통과, `vite build` 성공 (2026-12-27 실행) (갱신 2026-12-27)

## 8. 결과

- KWEB 학회 단톡방에 게임 공유 ✅ (사용자 답변. 발표나 시연은 없었음) (갱신 2026-12-27)
- 2026-12-01~12-27 동안 31판 시작, 16판 클리어, 닉네임 21개, 랭킹 기록 7개 ✅ (사용자가 실행한 Supabase 조회 결과. 판 수이며 사용자 수가 아님. 제작자 플레이를 구분하지 않음) (갱신 2026-12-27)

## 9. 문제와 해결 (근거 있는 것만)

- 같은 세션의 제출이 겹치거나 처리 중간에 실패하면 기록이 어긋날 수 있음 → PL/pgSQL 함수 하나로 묶고 행 잠금, 이미 클리어한 세션에는 저장된 결과 반환 ✅ (`3526f12`)
- Content-Type 없이 보낸 요청 본문이 문자열로 도착 → 문자열도 JSON으로 해석, 로컬 서버도 같은 규칙 적용 ✅ (`e524905`, api/_lib/http.js)
- Supabase 무료 프로젝트는 7일 동안 요청이 없으면 일시정지 → 매일 Vercel Cron ✅ (`0ecb501`)
- Supabase 기본 설정에서는 브라우저용 키로도 DB 함수 호출 가능 → 함수를 만든 마이그레이션에서 바로 실행 권한 회수 ✅ (migrations/002:82. 실제로 열린 적은 없음) (갱신 2026-12-27)
- 광고 차단 확장이 이름 때문에 요청을 막을 수 있음 → 이름 규칙, 필터 목록 대조 자동 점검에서 막히는 요청 0개 ✅ (CLAUDE.md 규칙 8, docs/compat-checklist.md 1절. Claude 자동 점검 결과이며 넣기로 사용자 승인)
- 스크립트로 진행 보고까지 흉내 낸 기록이 랭킹 1위에 오름 → 단계 통과 간격의 최소 기준을 높임. 수상한 기록은 직접 확인해 지움 ✅ (docs/operations.md 4절, `5b3516a` `c011d96`) (갱신 2026-12-27)

## 10. 링크

- GitHub: https://github.com/KWEB-unstructured/F12scaper ✅ (사용자 승인)
- 데모: https://f12scaper.vercel.app ✅ (사용자 승인, 2026-11-26, 2026-12-27 접속 확인) (갱신 2026-12-27)

## 11. 이미지 후보

로컬 개발 서버를 DB 없는 mock 모드로 띄워 2026-11-26에 캡처했습니다. 퍼즐 정답과 풀이 단서가 보이는 화면은 뺐습니다.

| 파일 (`images/` 사본)                | 종류    | 크기     | 무엇을 보여주는지                                                            | 원본 경로                                                                                |
| ------------------------------------ | ------- | -------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `images/01-start.png`                | 웹 화면 | 1440×900 | 시작 화면: 제목, 접속하기·랭킹 보기 버튼, 윤리 안내 문구                     | 로컬 캡처 `/`                                                                            |
| `images/02-prologue-library.png`     | 웹 화면 | 1440×900 | 프롤로그: 도서관 PC 앞 장면과 대사창                                         | 로컬 캡처 `/?scene=library`                                                              |
| `images/03-prologue-archive.png`     | 웹 화면 | 1440×900 | 프롤로그: 모니터 속 2016년에 멈춘 블로그 "THE ARCHIVE"                       | 로컬 캡처 `/?scene=archive`                                                              |
| `images/04-stage-screen.png`         | 웹 화면 | 1440×900 | 단계 화면 구성: 진행 표시, 타이머, 퍼즐 영역, 대사창, 정답 입력창, 힌트 버튼 | 로컬 캡처 `/?stage=1`                                                                    |
| `images/05-stage-server-request.png` | 웹 화면 | 1440×900 | 5단계: 열람 요청이 거부된 단말기 화면                                        | 로컬 캡처 `/?stage=5`                                                                    |
| `images/06-clear-record.png`         | 웹 화면 | 1440×500 | 클리어 화면: 최종 기록과 단계별 소요 시간 (테스트 데이터)                    | 로컬 캡처, 테스트 진행 데이터 주입. 풀이 단서가 될 수 있어 폴더에서 뺌 (갱신 2026-12-27) |
| `images/07-ranking.png`              | 웹 화면 | 1440×420 | 랭킹 표: 순위, 닉네임, 기록, 힌트 수, 노힌트 표시 (mock 데이터)              | 로컬 캡처, mock API 응답                                                                 |

- 07·09번의 기록과 닉네임은 실제 플레이 결과가 아닙니다. 대체 텍스트에 "테스트 데이터"라고 밝혀 주세요. (갱신 2026-12-27)
- 01~03번 배경은 팀원이 올린 `public/prologue/library-bg.png`(1672×941)입니다. 사용 허락 ✅ (사용자 답변 2026-11-26). 원본 파일은 복사하지 않았습니다. (갱신 2026-12-27)
- 아이콘·로고·가로 대표 이미지: 없음 (사용자 답변으로 비워 둠)
- 2026-12-27에 01·03·04·05·07을 다시 캡처(같은 파일명, 1440×900, 로컬 mock 모드). 단계 화면이 블로그 모양으로, 랭킹이 종이 순위표로 바뀜. 02는 거의 같아 그대로 둠 (갱신 2026-12-27)
- 캡처할 때 가린 부분: 01의 아래쪽 링크 일부, 04·05의 옆 메모(05는 글 목록도), 09의 단계 제목과 아래쪽 영역. 풀이 단서이거나 소개에 필요 없는 내용 (갱신 2026-12-27)
- 새 이미지 `images/08-time-loop.png` (1440×900): 게임오버 때 나오는 시간선 연출. 로컬에서 연출 함수를 직접 실행해 캡처 (갱신 2026-12-27)
- 새 이미지 `images/09-game-over.png` (1440×900): 게임오버 화면. 테스트 진행 데이터 주입 (갱신 2026-12-27)
- 아이콘 후보 `images/favicon.svg` (viewBox 64×64), 가로 이미지 후보 `images/og-image.jpg` (1200×630). 팀원 작업(`d4c5b88`) (갱신 2026-12-27)

## 12. 관련 활동·수상·경력 (사용자 답변)

- KWEB 학회 활동

## 13. 배운 점 (사용자 답변 "백엔드 처음, SQL 처음"을 바탕으로 작성. 문장은 사용자 확인 ✅) (갱신 2026-12-27)

- 첫 백엔드 프로젝트로 API 명세 작성부터 서버리스 함수 구현, 배포까지 경험
- 처음 써 본 SQL로 테이블 스키마와 트랜잭션 함수를 작성하며 동시 요청 처리를 다룸
- 브라우저가 보낸 값은 플레이어가 고칠 수 있으므로, 기록은 서버에 남긴 값으로 판정해야 한다는 점을 배움 ✅ (사용자 확인) (갱신 2026-12-27)

## 14. 제외한 내용과 이유

- 퍼즐 정답, 단계별 풀이 방식, 최종 요청 주소, 응답 헤더 이름: 공개하지 않기로 함(사용자 요청). 단계 번호와 개발자 도구도 짝지어 적지 않음
- 4단계 반전 장면 캡처, 클리어 화면 아래쪽 기능 카드: 풀이 단서가 보임
- 8단계 화면 캡처: 풀이 단서가 될 수 있어 찍지 않음 (갱신 2026-12-27)
- 직접 플레이한 기록(docs/operations.md): 쓰지 말라는 사용자 요청
- 랭킹 제외 기준의 구체적인 시간: 우회에 쓰일 수 있어 적지 않음. PR #19는 병합됨 (갱신 2026-12-27)
- 영어 지원: 주석이나 계획 문서에만 있음(미구현). 클리어 기록 공유와 `/api/hint`는 구현되어 4절과 3절로 옮김 (갱신 2026-12-27)
- PGlite 19개 시나리오 테스트: PR #10 본문에만 있고 저장소에 테스트가 없음
- 삭제한 표현 "해시로만 클라이언트에 둔다", "정답을 덮어쓰던 버그", "세션 ID 생성(Node.js)", "브라우저용 키로 호출할 수 있었음": 코드와 달라 정정함 (갱신 2026-12-27)
- 발표·시연: 없었음(사용자 답변) (갱신 2026-12-27)

## 포트폴리오 저장소 반영 기록 (2026-11-26)

- 사실 확인(content-fact-checker) 지적 반영: 핵심 기능에서 개발자 도구 이름 삭제(풀이 단서·근거 없음), 프롤로그 설명을 시트 표현으로, 5단계 서버 API·5·8단계 화면으로 정정, 버그 수정 en "correct answer"로, Cron 호출 대상·Supabase 기본 설정·역할 세부 삭제, 광고 차단 점검을 "Claude Code 자동 점검"으로 명시, 테이블 이름·"프레임워크 없이" 삭제, 한 줄 소개를 1절 표현으로, 요약에 "API 4개"
- 배운 점 2문장: 사용자 확인 ✅ ("좋네", 2026-11-26)
- 이미지: 01~03 배경 이미지 사용 허락 ✅ (사용자 답변 2026-11-26). 01 = 대표 이미지(thumbnail), 02·03·04·05·07 = 화면. 06 클리어 화면은 단계 제목이 풀이 단서가 될 수 있어 제외(사용자 답변). 07은 1440×420 → 배경색으로 위아래를 채워 1440×900(16:10, 자르지 않음)
- 새 기술 JavaScript·SQL·HTML·Vercel Functions·Supabase·PostgreSQL: 모두 핵심 기술 (사용자 답변)
- 순서: KUrdination 바로 뒤 (사용자 답변)
- 관련 활동: KWEB (`related: ["kweb"]`), KWEB 활동 설명에 F12scaper 백엔드·배포 추가

## 업데이트 (2026-12-27)

- API 4개 → 7개 ✅: `api/`에 start, stage5, verify, ranking, hint, progress, feedback. 추가된 3개의 커밋은 모두 gaudium1257 (feedback `fb20944` 2026-12-01, hint·progress `db43880` 2026-12-21, 보강 `5b3516a`). 위 14절의 "`/api/hint` 미구현"은 이 내용으로 대체된다.
- 배포 확인 ✅: https://f12scaper.vercel.app 의 hint·progress·feedback이 빈 요청에 자체 오류(400)로 응답 (2026-12-27)
- 추가된 API의 역할: hint = 힌트 제공과 사용 개수 기록, progress = 진행 상황을 서버 기록과 대조, feedback = 플레이어 의견(별점·한 줄) 저장
- 반영: 요약·핵심 포인트의 개수, Vercel Functions 설명, 배포 확인일. 그 밖의 12월 변경과 새 화면 캡처는 이번 갱신본의 각 절에 적었다. (갱신 2026-12-27)

## 포트폴리오 저장소 반영 기록 (2026-12-27, 갱신본)

- `f12scaper.changes.md`의 항목을 모두 반영. Web Audio API는 보조 기술(`home: false`)로 등록
- 이미지: 01·03·04·05·07 교체, 08·09 추가, alt는 changes.md의 문구 사용. `og-image.jpg`는 쓰지 않음
- 로고: `favicon.svg`(팀원 작업)를 512×512 PNG로 바꿔 사용, 사용 허락은 사용자 답변(2026-12-27)
- 랭킹 검사의 한계에 대한 문장은 우회에 쓰일 수 있어 빼기로 함(사용자 결정 2026-12-27)
- 3절 15번 정정: git 기록상 영수증 모양 화면(`src/screens/clear.js`)은 팀원이 만들었고(`f2743e9`), 게임오버 처리와 시간선 연출은 내 커밋(`db43880`)이라 JSON에는 "팀원이 만든 클리어 화면의 영수증 UI를 활용한 게임오버 화면"으로 적음

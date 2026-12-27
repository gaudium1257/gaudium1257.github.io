# 프렌빌(FRIENDVILL) 팩트시트

- 조사일: 2026-12-27
- 저장소: https://github.com/THEHACK-GROBLE-TEAM4/somun-village (공개) / 기준 커밋: a59dbf5 (origin/main)
- 내 git 신원: gaudium1257, 김태호 (Taeho Kim) (같은 이메일)

## 1. 개요

- 한 줄 소개: 친구들의 답으로 만든 캐릭터가 내 마을에 입주하는 모바일 웹 서비스 ✅ (README.md)
- 흐름: 주민 3명이 모이면 2,900원을 결제해 분석 리포트를 연다 ✅ (lib/constants.ts)
- 계기: 내가 모르는 나를 재미있는 과정으로 알아가기 위해 ✅ (사용자 답변)
- 맥락: THEHACK CAMPUS × Groble 연합 해커톤 ✅ (사용자 답변, 결과 발표 이미지)

## 2. 기간·팀

- 기간: 2026-11-28 ~ 2026-12-05 ✅ (첫/마지막 커밋)
- 커밋(main): 전체 101 / 내 커밋 88, 병합 제외 51 (참고용) ✅
- 팀: 3명, 이름 비공개 ✅ (사용자 답변). git 작성자는 2명이고 README도 2명 분담으로 적혀 있음
- 내 역할: 풀스택 개발 ✅ (사용자 답변, README 담당 표)

## 3. 내가 한 일

- 질문에 답하면 캐릭터가 마을에 초대되는 방식 제안 ✅ (사용자 답변). "내가 모르는 나" 아이디어는 다른 팀원
- Next.js 뼈대, 서버 API, Firestore 데이터 계층 ✅ (1b4bd66, df4cc18)
- 그로블 결제 주문, 웹훅 서명 검증, 잠금 해제·환불 처리 ✅ (9abfc45, e8779da)
- 설문 집계와 리포트 화면 ✅ (39ca3dc)
- Claude API 연동: 검열, 캐릭터 문구, 분석 리포트 ✅ (da7a9e7, edf0cba)
- 구글 로그인, 계정당 마을 하나 제한 ✅ (e005e41, 1f4fd92)
- 첫 화면·색상 개편 ✅ (a51da89, 74c3773, 사용자 답변)
- 겨울 디자인: 제안받은 아이디어를 코드로 적용 ✅ (46a5827, 사용자 답변)
- 팀원이 한 일: 로고, 처음 20문항, 답→파츠 변환, 캐릭터·마을 원본 그림, 설문·마을 화면 첫 버전 ✅

## 4. 핵심 기능 (구현 확인된 것만)

- 설문으로 만드는 캐릭터 ✅ (components/survey/JoinFlow.tsx, lib/character/parts.ts)
- 주민이 모이는 마을과 프로필 카드 ✅ (components/village/VillageView.tsx)
- 분석 리포트 ✅ (lib/report/aggregate.ts, lib/server/llm.ts)
- 결제와 자동 잠금 해제·환불 시 잠금 ✅ (lib/payment/groble.ts:148)
- 리포트 다시 받기 ✅ (lib/server/service.ts:498)
- 결제 전 맛보기 ✅ (lib/server/service.ts:380)
- 글 검열: 금칙어 → LLM ✅ (lib/server/moderate.ts)
- 9:16 스토리 이미지 ✅ (components/share/exportStory.tsx:67)

## 5. 구조

- 브라우저 → Next.js 서버 API → Cloud Firestore. 브라우저의 직접 접근은 거절 ✅ (firestore.rules)
- 주문 생성 → 그로블 결제창 → 서명된 웹훅 → 주문·마을 상태 변경 ✅ (app/api/webhooks/groble/route.ts)
- 집계 저장 → Netlify 백그라운드 함수가 Claude API 호출 → 화면이 상태 확인 ✅ (lib/server/analysis-job.ts)

## 6. 기술 스택 (실사용 확인)

| 분류     | 기술                         | 근거                               |
| -------- | ---------------------------- | ---------------------------------- |
| language | TypeScript                   | 앱·서버 코드 전체                  |
| frontend | Next.js, React, Tailwind CSS | app/, app/globals.css              |
| backend  | Firebase Authentication      | lib/firebase-client.ts             |
| ai-ml    | Claude API                   | lib/server/llm.ts                  |
| database | Cloud Firestore              | lib/server/store-firestore.ts      |
| infra    | Netlify                      | netlify.toml, netlify/functions/   |
| tooling  | Three.js                     | tools/ (그림 제작 도구에서만 사용) |
| other    | Groble                       | lib/payment/groble.ts              |

- 보조 라이브러리: jose(토큰 검증), Zod(LLM 출력 형식) ✅
- AI 도구: Claude Code ✅ (사용자 답변)

## 7. 현재 상태·배포

- 개발 상태: 완료 ✅ (사용자 답변)
- 배포: Netlify / https://somun-village.netlify.app / 2026-12-27 HTTP 200 ✅
- 테스트 42개 통과 ✅ (2026-12-27 실행). GitHub Actions와 라이선스 파일 없음 ✅

## 8. 결과

- 3위, 대회 기간 매출 40,600원 ✅ (결과 발표 이미지, 운영 DB의 결제 14건과 일치)
- 누적 결제 15건, 43,500원, 환불 5건 제외 ✅ (2026-12-27 운영 DB)
- 마을 140개, 입주 캐릭터 587명 ✅ (2026-12-27 운영 DB, 시험용 마을이 섞였는지는 구분하지 못함)
- 저장된 리포트 15개 모두 분석 글 작성 완료, 작성 시간 중앙값 31.7초 ✅ (운영 DB)
- 발표함 ✅ (사용자 답변)

## 9. 문제와 해결

- 문제: 리포트 작성이 서버 함수의 10초 제한에 잘림 → 해결: 백그라운드 함수로 분리 (028d8f3) ✅
- 문제: 로그인 라이브러리의 모듈 충돌로 서버 API가 모두 500 → 해결: jose로 직접 검증 (e8779da, 2e43645) ✅
- 문제: 인스타그램 앱 안에서 구글 로그인 불가 → 해결: 크롬·사파리로 여는 기능 추가 (9864ac9) ✅. 실제 휴대폰 확인 여부 ❓

## 10. 링크

- https://github.com/THEHACK-GROBLE-TEAM4/somun-village
- https://somun-village.netlify.app

## 11. 이미지 후보

| 파일 (`images/` 사본)                                  | 종류      | 크기      | 무엇을 보여주는지                              | 원본 경로                 |
| ------------------------------------------------------ | --------- | --------- | ---------------------------------------------- | ------------------------- |
| `icon.png`                                             | 아이콘    | 512×512   | 깃발을 꽂은 강아지 얼굴                        | app/icon.png              |
| `thumbnail.png`                                        | 가로 대표 | 1200×630  | 겨울 언덕 위 로고                              | assets/og/base_winter.png |
| `thumbnail-original.png`                               | 가로 대표 | 1200×630  | 초록 언덕 위 로고                              | assets/og/base.png        |
| `01-home-winter.png`, `02-home-original.png`           | 앱 화면   | 1170×2532 | 첫 화면과 구글 로그인 버튼                     | 새 캡처                   |
| `03-survey-winter.png`, `04-survey-original.png`       | 앱 화면   | 1170×2532 | 12번째 문항과 만들어지는 캐릭터                | 새 캡처                   |
| `05-character-winter.png`, `06-character-original.png` | 앱 화면   | 1170×2532 | 완성된 캐릭터와 이름 짓기                      | 새 캡처                   |
| `07-village-winter.png`, `08-village-original.png`     | 앱 화면   | 1170×2532 | 주민 8명이 모인 마을                           | 새 캡처                   |
| `09-profile-winter.png`, `10-profile-original.png`     | 앱 화면   | 1170×2532 | 주민 프로필 카드                               | 새 캡처                   |
| `11-card-winter.png`, `12-card-original.png`           | 앱 화면   | 1170×2532 | 특별 캐릭터 카드와 능력치                      | 새 캡처                   |
| `13-report.png`                                        | 앱 화면   | 1170×2532 | Claude가 쓴 리포트 본문 (두 디자인이 같아 1장) | 새 캡처                   |

- 화면은 로컬에서 지어낸 이름과 답으로 만든 예시이며 실제 사용자 정보가 없음. 리포트 본문은 실제 서비스 코드로 생성함

## 12. 관련 활동·수상·경력

- THE해커톤 캠퍼스 활동 ✅ (사용자 답변)

## 13. 배운 점

- 첫 수익화 프로젝트 ✅ (사용자 답변). 환불·중복 결제에 관한 문장은 사용자 요청으로 보완한 초안 🟡

## 14. 제외한 내용과 이유

- 영어·일본어 지원: 추가 후 삭제 (8f7abb3)
- 캐릭터 등급: 삭제 (f777378)
- 인스타그램 로그인 "해결 확인": 실제 휴대폰 확인 근거가 없어 구현한 내용만 기재
- 홍보 릴스: 저장소 밖 작업이고 공개 링크가 없음

## 포트폴리오 저장소 반영 기록 (2026-12-27)

- 사용자 답변 ✅: 심사 기준은 대회 기간 실제 매출액. 13절의 환불·중복 결제 문장은 그대로 사용. 3위는 수상 섹션에도 등록. 순서는 구도리 뒤 3번째
- 사실 검사로 고친 문장: "환불까지 자동 처리" → 전체 환불 시 다시 잠금, 마을·캐릭터 수에 시험용 포함 가능성 표시, 라이브러리를 뺀 것이 아니라 `firebase-admin`의 인증 모듈만 jose로 대체, 브라우저가 서버 API"만" 호출한다는 표현 정정(구글 로그인은 Firebase를 직접 호출), 영어 "core concept" → service format
- 기술: Claude API, Cloud Firestore, Netlify, Groble은 핵심. Firebase Authentication(로그인 도구)과 Three.js(제작 도구에서만 사용)는 보조
- 이미지: 겨울 화면 7장과 기본 디자인 마을 1장. 대표 이미지는 `thumbnail.png`의 하늘을 위로 늘려 16:10으로 맞춤(자르지 않음)
- 수상 로고: THE해커톤 CAMPUS 로고(아카이브 저장소 `src/app/icon.svg`)

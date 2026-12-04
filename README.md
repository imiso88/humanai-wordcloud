# So'z buluti · 실시간 워드클라우드 (휴먼AI융합교육원) — 배포용

학생은 **QR만 찍으면** 로그인 없이 바로 입력 화면으로 들어갑니다.

## 배포 3단계 (약 5분)
1. 이 폴더에서 터미널 실행: `npx vercel --prod`
   - 처음이면 Vercel 로그인 → 프로젝트 이름 `humanai-wordcloud` → 나머지는 Enter
2. Vercel 대시보드 → 프로젝트 → **Storage** → **Create** → **Blob** → **Public** → **Connect to project**
3. 다시 `npx vercel --prod` 실행 → 나온 주소(https://humanai-wordcloud-….vercel.app)로 접속

## 사용 순서
주제 작성 → 만들기 → **QR 화면**(첫 화면) 띄우기 → 학생이 QR 촬영 후 단어 제출 → **워드클라우드 보기**

## 키워드 번역(우즈베크어·한국어)
- 발표 화면의 키워드는 Vercel AI Gateway로 자동 번역됩니다(기본 모델: anthropic/claude-haiku-5.5).
- Vercel에 배포하면 별도 키 없이 동작합니다. 대시보드 **AI Gateway** 메뉴에서 사용을 켜 두세요(무료 크레딧 제공).
- 번역이 안 되면 입력한 단어 그대로 표시됩니다.

## 참고
- 무료(Hobby) 플랜은 Blob 작업 수에 월 한도가 있습니다. 수업이 끝나면 발표 탭을 닫아 주세요(화면이 가려지면 조회를 멈춥니다).
- 1인당 제출 횟수는 학생 브라우저에 기록됩니다.

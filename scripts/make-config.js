/* 배포할 때 환경값을 읽어 config.js 를 만든다 (넷리파이 빌드용).
   사내 서버(컨테이너)는 docker-entrypoint.d/40-cinesys-config.sh 가 같은 일을 한다.

   여기에는 FIREBASE_API_KEY 만 넣는다.
   이 파일은 공개 주소로 그대로 서비스되므로 브라우저가 실제로 쓰는 값만 담아야 한다.
   파이어베이스 웹 apiKey 는 브라우저에 가는 공개 식별자이고 실제 보호는 규칙이 한다.
   TMDB·KOBIS 키는 브라우저가 쓰지 않는다 — netlify/functions 가 서버에서만 쓰므로
   여기 담으면 아무 이득 없이 공개된다. 담지 말 것. */
const fs = require('fs');

try {
  const key = String(process.env.FIREBASE_API_KEY || '');
  fs.writeFileSync('config.js',
    'window.CINESYS_CONFIG = {\n  FIREBASE_API_KEY: ' + JSON.stringify(key) + '\n};\n');
  console.log('[cinesys] config.js 생성 — FIREBASE_API_KEY:', key ? '있음' : '비어 있음');
} catch (e) {
  /* 여기서 멈추면 배포 전체가 실패한다. config.js 가 없어도 앱은 뜨므로 경고만 남긴다. */
  console.warn('[cinesys] config.js 생성 실패 — 설정값 없이 진행합니다:', e.message);
}

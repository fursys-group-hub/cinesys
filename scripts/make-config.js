/* 배포할 때 환경값을 읽어 config.js 를 만든다.
   사내 서버(컨테이너)는 docker-entrypoint.d/40-cinesys-config.sh 가 같은 일을 하고,
   여기는 넷리파이 빌드용이다. 값이 없어도 빈 문자열로 만들어 두어야
   config.js 가 404 가 나지 않고 앱이 그대로 뜬다.
   파이어베이스 웹 apiKey 는 브라우저에 가는 공개 식별자이고,
   실제 보호는 파이어베이스 규칙(firebase-rules.json)이 한다. */
const fs = require('fs');

const q = v => JSON.stringify(String(v == null ? '' : v));

try {
  const out =
    'window.CINESYS_CONFIG = {\n' +
    '  FIREBASE_API_KEY: ' + q(process.env.FIREBASE_API_KEY) + ',\n' +
    '  TMDB_KEY: ' + q(process.env.TMDB_KEY) + ',\n' +
    '  KOBIS_KEY: ' + q(process.env.KOBIS_KEY) + '\n' +
    '};\n';
  fs.writeFileSync('config.js', out);
  const has = k => (process.env[k] ? '있음' : '비어 있음');
  console.log('[cinesys] config.js 생성 — FIREBASE_API_KEY:', has('FIREBASE_API_KEY'),
              '· TMDB_KEY:', has('TMDB_KEY'), '· KOBIS_KEY:', has('KOBIS_KEY'));
} catch (e) {
  /* 여기서 멈추면 배포 전체가 실패한다. config.js 가 없어도 앱은 뜨므로 경고만 남긴다. */
  console.warn('[cinesys] config.js 생성 실패 — 설정값 없이 진행합니다:', e.message);
}

/* 이미지로 저장할 때도 우리 글꼴이 쓰이게 미리 불러와요 */
try{['400 16px NotoKR','700 16px NotoKR','16px AppSym','16px AppEmoji'].forEach(function(f){document.fonts.load(f).catch(function(){})})}catch(e){}
(function () {
'use strict';

/* ───── 앱 정보 (버전·업데이트 내용) ───── */
/* preview: 미리보기(게시 페이지)에서는 인터넷을 쓰지 않고 저장 환율로 계산. 앱(APK)에서는 false */
/* 앱(APK) 안에서는 window.Android(폰 기능 연결)가 있다. 웹(github.io)과 앱은 인터넷으로 환율을 받고, 그 밖(미리보기)은 저장 환율만 쓴다 */
const NATIVE = typeof window.Android === 'object' && window.Android ? window.Android : null;
/* 웹앱을 만들 때 빌드 번호(예: 1.10)가 여기에 들어가요. 앱(APK)은 폰에 설치된 버전 번호를 써요 */
const BUILD = '2.0.11';
const CODE = 47; /* apktool.yml versionCode — 새 버전 비교용 (syncver가 맞춤) */
const APP = { name: '가늠', version: '', label: '', repo: 'mini-2026/ganeum', preview: !NATIVE && !/github\.io$/.test(location.hostname), shareBase: 'https://mini-2026.github.io/ganeum/' };
APP.web = !NATIVE && !APP.preview;
/* 아이폰 웹앱: 한 번 열면 인터넷 없이도 열리게 (같은 주소의 다른 앱 저장분은 건드리지 않는 sw.js) */
if (APP.web && 'serviceWorker' in navigator && window.isSecureContext && /\/ganeum\//.test(location.pathname)) {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* 무시 */ }); });
}
const NOTES = [
  { v: 'v2.0.11', d: '2026.12.31', items: [
    "🔤 글꼴·기호·이모지를 앱에 넣었어요. 휴대폰이나 폰 글꼴 설정이 달라도 똑같이 보여요",
  ] },
  { v: 'v2.0.10', d: '2026.12.30', items: [
    "🧾 여행 지출 목록이 생겼어요. 메모를 남기고, 잘못 넣은 것만 골라 지울 수 있어요",
    "💱 실제로 환전한 환율을 '내 환율'로 넣어 계산할 수 있어요",
    "↕️ 통화와 계산기 칩의 순서를 바꿀 수 있어요",
    "🗑️ 계산 기록을 하나씩 지울 수 있어요",
    "📱 가로 화면과 낮은 화면에서도 결과가 보여요",
    "🐞 식 속 숫자를 고칠 때 기호가 겹치던 문제, 여행 예산의 통화가 원으로 바뀌던 문제, 백업 알림이 버튼을 가리던 문제를 고쳤어요",
  ] },
  { v: 'v2.0.9', d: '2026.12.27', items: [
    "📱 화면이 꺼진 사이 휴대폰이 앱을 정리해도 앱이 꺼지지 않고 다시 열려요",
  ] },
  { v: 'v2.0.8', d: '2026.12.27', items: [
    "🔠 글자 크기를 '아주 크게'로 하면 계산 결과가 숫자판과 겹쳐 보이던 문제를 고쳤어요",
    "🔘 백업을 불러올 때 확인 창의 노란 버튼을 안전한 '돌아가기'로 바꿨어요. 기록이 바뀌는 '불러오기'는 빨간 글씨예요",
    "🔍 아이폰에서 입력칸을 누르면 화면이 확대되던 문제를 고쳤어요",
  ] },
  { v: 'v2.0.7', d: '2026.12.27', items: [
    "🔠 글자 크기를 '아주 크게'로 하면 정보 창 '화면' 칸의 버튼이 잘리던 문제를 고쳤어요",
    "💾 정보 창을 보는 중에 백업 알림이 위에 겹쳐 뜨지 않아요",
    "🌱 처음 설치했을 때는 백업 알림이 뜨지 않아요. 내가 만든 계산식이나 기록이 쌓인 뒤에 알려 드려요",
  ] },
  { v: 'v2.0.6', d: '2026.12.27', items: [
    "🏷️ 왼쪽 아래 버전 표시를 작고 깔끔하게 바꿨어요. 앞 두 자리만 보이고, 누르면 전체 번호와 업데이트 내용이 나와요",
    "🟡 새 버전이 나오면 버전 글씨가 노랗고 굵게 바뀌어요",
  ] },
  { v: 'v2.0.5', d: '2026.12.24', items: [
    "📖 정보 창의 지난 업데이트 내용을 접어 뒀어요 — '지난 업데이트 보기'를 누르면 펼쳐져요",
  ] },
  { v: 'v2.0.4', d: '2026.12.23', items: [
    "🔠 글자 크기를 '크게'·'아주 크게'로 해도 왼쪽 아래 버전 표시는 그대로예요",
  ] },
  { v: 'v2.0.3', d: '2026.12.23', items: [
    "🔧 정보 창을 열면 백업 알림 줄이 위에 겹쳐 보이던 것을 고쳤어요",
    "📱 정보 창 '화면 색'에서 '어둡게'가 아랫줄로 떨어지던 것을 고치고, 버튼 크기를 다른 앱과 같게 맞췄어요",
  ] },
  { v: 'v2.0.2', d: '2026.12.23', items: [
    "✈️ 환율 탭에 여행 예산이 생겼어요. 총예산과 마지막 날을 넣으면 쓸 때마다 빼서 남은 돈과 하루에 쓸 수 있는 돈을 보여 드려요",
    "💾 백업한 지 오래되면 화면 위에 한 줄로 알려 드리고, 정보 창에서 마지막 백업 날짜를 볼 수 있어요",
  ] },
  { v: 'v2.0.1', d: '2026.12.23', items: [
    "📝 웹에서 '다음부터 묻지 않기' 설정이 다른 앱에까지 적용되던 문제를 고쳤어요",
  ] },
  { v: 'v2.0.0', d: '2026.12.21', items: [
    "☀️ 화면이 어둡게 보이던 문제를 고쳤어요 — 업데이트하면 한 번 '밝게'로 맞춰요 (어둡게 쓰려면 정보 창 '화면'에서 다시 골라 주세요)",
    "🔢 버전 표시를 새 방식(2.0.0)으로 바꿨어요",
  ] },
  { v: 'v1.35', d: '2026.12.21', items: [
    "☀️ 화면 색 기본값을 '밝게'로 바꿨어요 (정보 창 '화면'에서 바꿀 수 있어요)",
  ] },
  { v: 'v1.34', d: '2026.12.13', items: [
    "🔄 정보 창의 '새 버전 확인'을 동그란 아이콘 버튼으로 바꾸고, 버튼을 누르기 쉽게 했어요"
  ] },
  { v: 'v1.33', d: '2026.12.13', items: [
    "🎨 왼쪽 아래 버전 표시를 모든 앱과 같은 모양·크기로 맞췄어요. 새 버전이 있으면 연노랑으로 바뀌어요",
    "🗂️ 버전을 누르면 나오는 정보 창을 모든 앱과 같은 카드 모양으로 바꿨어요",
    "✨ 업데이트 버튼을 작게 줄이고 이름을 '업데이트'로 짧게 바꿨어요"
  ] },
  { v: 'v1.32', d: '2026.12.13', items: [
    "🔔 새 버전 알림 창을 없앴어요. 새 버전이 나오면 왼쪽 아래 버전 표시가 진한 노란색으로 바뀌어요 — 눌러서 받으면 돼요"
  ] },
  { v: 'v1.31', d: '2026.12.13', items: [
    "🔔 새 버전 확인이 안 됐을 때 '최신이에요'로 잘못 보이던 문제를 고쳤어요"
  ] },
  { v: 'v1.30', d: '2026.12.11', items: [
    "✏️ 찾기·계산식 안내 문구를 다른 화면과 같은 말투로 다듬었어요"
  ] },
  { v: 'v1.29', d: '2026.12.08', items: [
    "🔒 휴대폰 보안 검사(Play 프로텍트)에 걸리지 않도록 앱 안에서 바로 설치하는 기능을 뺐어요. 새 버전은 [업데이트 받기]를 누르면 브라우저에서 받아져요. 받은 파일을 열어 설치하면 돼요",
  ] },
  { v: 'v1.28', d: '2026.12.04', items: [
    "✏️ 백업 비밀번호가 틀렸을 때 어떻게 하면 되는지 같이 알려 드려요",
  ] },
  { v: 'v1.27', d: '2026.12.03', items: [
    "🛠️ 저장된 기록이 망가져 있어도 계산식 칸이 사라지지 않아요",
    "🔒 이상한 환율 값은 받지 않아요",
    "↩️ 계산 기록을 지운 뒤에도 '되돌리기'로 살릴 수 있어요",
    "📏 단위를 lb·oz 기호로 바꾸고, 안내 문구를 다듬었어요",
    "🧹 예시 화면에서 위쪽을 가리던 알림을 뺐어요"
  ] },
  { v: 'v1.26', d: '2026.11.27', items: [
    "💶 처음 보이는 통화를 원·달러·유로(핀란드 등)로 바꿨어요. 엔·위안은 '통화 추가·빼기'에서 넣을 수 있어요"
  ] },
  { v: 'v1.25', d: '2026.11.27', items: [
    "🌍 나라나 도시 이름으로 찾으면 그 나라 통화가 나와요 (예: 핀란드 → 유로, 다낭 → 베트남 동)"
  ] },
  { v: 'v1.24', d: '2026.11.27', items: [
    "🔎 찾는 통화가 없으면 안내가 나와요",
    "👓 글자를 크게 해도 찾기 칸과 환율 버튼이 잘 보이게 다듬었어요"
  ] },
  { v: 'v1.23', d: '2026.11.26', items: [
    '🔤 계산식 묶음의 마일·갤런을 mi·gal로, 해외 단위 설명을 °F·mi·lb로 바꿨어요',
    "✏️ 저장한 뒤에는 '적던 글이 남아 있어요' 알림이 다시 뜨지 않아요"
  ] },
  { v: 'v1.22', d: '2026.11.26', items: [
    '✅ 앱 안에서 새 버전 받기가 잘 되는지 확인하는 버전이에요. 이 버전부터는 버전 정보 창에서 바로 받아서 설치할 수 있어요'
  ] },
  { v: 'v1.21', d: '2026.11.26', items: [
    "⬇️ 새 버전을 앱 안에서 바로 받아요. 버전 정보 창에서 '업데이트 받기'를 누르면 받는 정도(%)가 보이고, 다 받으면 설치 화면이 열려요. 받은 파일은 앱을 다시 열 때 저절로 지워져서 폰에 쌓이지 않아요",
    '🔒 받은 파일이 가늠에서 만든 진짜 새 버전인지 확인한 뒤에만 설치해요',
    '💾 백업 파일이 너무 크면(5MB 넘음) 그냥 멈추지 않고 파일 크기와 함께 알려 드려요'
  ] },
  { v: 'v1.20', d: '2026.11.26', items: [
    '🛟 계산식을 100개 넘게 저장하면 다시 열 때 101번째부터 사라지던 문제를 고쳤어요. 이제 500개까지 저장되고, 꽉 차면 미리 알려 드려요',
    '🔗 공유한 계산식 링크가 열리지 않던 문제를 고쳤어요. 앱이 있으면 앱에서, 아이폰은 웹에서 바로 열려요',
    '💱 환율 탭 최근 환산에 지우기 버튼이 생겼어요. 환율이 3일 넘게 지난 값이면 알려 드려요',
    '👓 버튼과 글씨를 더 크게 키웠어요. 글자 아주 크게에서도 환율 목록과 결과가 화면에 잘 보여요',
    "🔔 새 버전 알림을 밝은 화면에서도 잘 보이게 바꿨어요. 아래 탭 이름은 '계산식'으로 짧게 바꿨어요",
    '🔢 아주 큰 수는 1e45 대신 1 × 10⁴⁵처럼 보여 줘요'
  ] },
  { v: 'v1.19', d: '2026.11.25', items: [
    "⛽ 주유하면 몇 km: 계산기 아래 '⛽ 주유하면 몇 km'를 누르고 주유할 금액과 기름값(1L 가격)을 넣으면, 계기판 거리가 몇 km 늘어날지 바로 나와요 (예: 4만 원·1,790원 → 약 304km). 자주 쓰는 계산에 '갈 거리 → 주유 금액'과 '계기판으로 연비 구하기'도 있어요. 구한 연비와 기름값은 주유 계산에 저절로 들어가요"
  ] },
  { v: 'v1.18', d: '2026.11.20', items: [
    "📝 적던 글 지키기: 글을 적다가 앱이 꺼져도 사라지지 않아요. 다시 열어 같은 칸을 열면 적던 글이 그대로 이어져요 (필요 없으면 '버리기'를 눌러 주세요)",
  ] },
  { v: 'v1.17', d: '2026.11.20', items: [
    '💾 \'저장할까요?\' 창에서 \'다음부터 묻지 않고 바로 저장\'을 누르면, 다음부터는 닫을 때 묻지 않고 저장해요. 저장한 뒤 뜨는 \'다시 묻기\'를 누르면 다시 물어봐요',
  ] },
  { v: 'v1.16', d: '2026.11.20', items: [
    '💾 글을 적던 창을 × 나 뒤로 가기로 닫으면 \'저장할까요?\'라고 물어봐요. \'저장\'·\'저장 안 함\'·\'계속 적기\' 중에 골라 주세요',
  ] },
  { v: 'v1.15', d: '2026.11.20', items: [
    '✋ 글을 적던 창의 바깥을 실수로 눌러도 창이 닫히지 않아요. 적던 내용이 사라지지 않게 \'입력한 내용이 있어요\'라고 알려 드려요. 닫으려면 × 버튼을 눌러 주세요',
  ] },
  { v: 'v1.14', d: '2026.11.20', items: [
    '💬 창이 열려 있을 때 알림이 창 뒤에 가려 안 보이던 문제를 고쳤어요. 이제 화면 위쪽에 보여요',
  ] },
  { v: 'v1.13', d: '2026.11.18', items: [
    '✏️ 문구 다듬기: 아이폰(웹)에서 저장 안내를 ‘이 브라우저에만 저장돼요’로 쉽게 바꾸고, 설명서의 ‘누르세요’를 ‘눌러 주세요’로 부드럽게 바꿨어요',
  ] },
  { v: 'v1.12', d: '2026.11.15', items: [
    '✏️ 문구 다듬기: 띄어쓰기(붙여 넣으면)를 맞추고, 백업 안내를 부드러운 말로 바꿨어요. 비밀번호·저장 공간 안내를 다른 앱과 같은 말로 맞추고, ‘내 데이터 백업’을 ‘내 기록 백업’으로 바꿨어요',
  ] },
  { v: 'v1.11', d: '2026.11.13', items: [
    '🔒 백업 비밀번호를 더 튼튼하게: 이제 8글자 이상으로 넣어요. 숫자만 넣으면 한 번 더 알려 드려요. 전에 6글자로 잠근 백업도 그대로 열려요',
    '🔒 잠근 백업 파일을 풀기 훨씬 어렵게 바꿨어요 (다른 앱과 같은 방식)',
    '✈️ 해외에서 처음 설치해도 그 나라 통화가 환율 맨 위에 올라와요 (한국에서는 그대로예요)',
    '📶 아이폰 웹앱이 한 번 열고 나면 인터넷이 없어도 열려요. 환율은 마지막에 받은 값으로 계산해요',
    '💬 저장하지 못했을 때 안내를 더 정확하게 바꿨어요 (폰 사진을 지우라는 뜻이 아니에요). 다시 실패하면 다시 알려 드려요',
    '👓 "테마"를 "화면 색"으로, 글자 크기 "아주 크게"를 조금 더 크게, 괄호 ( ) 키와 계산 기록 줄을 누르기 쉽게 키웠어요',
    '🔒 다운로드 페이지가 바깥 사이트 그림을 불러오지 않게 했어요'
  ] },
  { v: 'v1.10', d: '2026.11.12', items: [
    '🔒 백업 파일을 비밀번호로 잠글 수 있어요 (선택). 잠근 백업은 비밀번호를 알아야 열려요',
    '🔒 보안 강화: 정해진 파일 말고는 화면에서 실행되지 않게 막고, 인터넷은 환율과 새 버전 확인에만 써요. 바깥 링크는 정해진 안전한 주소만 열고, 폰 자동 백업에서도 빠져요',
    '🔎 찾기: 계산 기록·자주 쓰는 계산·통화 고르기에서 여러 단어로 찾아요 (예: 부가 1.1)',
    '💱 환율 탭에 최근 환산 기록이 생겼어요. 누르면 그 금액으로 다시 계산해요. 해외에 가면 그 나라 통화를 맨 위에 넣어 드려요',
    '👀 처음 쓰는 분을 위해 "예시로 둘러보기"가 생겼어요 (예시는 저장되지 않아요)',
    '✏️ 쉬운 말로 바꿨어요: 프리셋 → 자주 쓰는 계산·계산식, 편집 → 고치기, 삭제 → 지우기, 꾹 → 길게. 기본 계산식과 내가 넣은 계산식을 나눠 보여요',
    '👓 회색 글자를 더 진하게, 작은 버튼을 더 크게 했어요. 환율 탭 위 버튼에 이름을 붙였어요. 버전 정보 창을 다른 앱과 같은 순서·글자 크기로 맞췄어요',
    '📱 아이폰 웹앱 화면이 아주 작게 보이던 문제와 버전 번호가 v1.1로 보이던 문제를 고쳤어요. 웹에서도 "새 버전 확인"이 돼요',
    '0으로 나눈 뒤 숫자를 누르면 새 계산으로 시작해요. 음수는 −5처럼 보여요. 저장 공간이 부족해 저장하지 못하면 알려 드려요'
  ] },
  { v: 'v1.9', d: '2026.11.05', items: ['보안 강화: 앱 화면이 허락된 곳 말고는 스크립트를 불러오지 못하게 막고, 폰의 다른 파일을 읽지 못하게 하고, 업데이트 파일은 이 앱 저장소 주소에서만 받아요'] },
  { v: 'v1.8', d: '2026.11.05', items: ['계산식 묶음 「한국 단위」: 근↔g(고기 600g·채소 375g), 돈↔g, cm→인치, km→mi, kg→파운드', '왼쪽 아래 버전 → 화면: 밝게·어둡게 직접 고르기, 글자 크게·아주 크게'] },
  { v: 'v1.7', d: '2026.11.05', items: ['내 기록 백업: 계산 기록·계산식·통화 목록을 파일로 저장했다가 새 폰에서 불러오기 (왼쪽 아래 버전)'] },
  { v: 'v1.6', d: '2026.11.01', items: ['환율 탭에도 복사 버튼: "100 USD = 133,804원 = 15,788 JPY"처럼 한 번에 복사'] },
  { v: 'v1.5', d: '2026.11.01', items: ['16자리가 넘는 아주 큰 수도 끝자리까지 정확하게 계산해요 (99,999,999×99,999,999 = 9,999,999,800,000,001)', '계산 기록을 길게 누르면 그 계산을 계산식으로 바로 저장해요'] },
  { v: 'v1.4', d: '2026.11.01', items: ['새 버전이 나오면 왼쪽 아래 버전 글씨가 노란색으로 바뀌어요', '버전 정보 창을 다른 앱들과 같은 모양으로 맞췄어요'] },
  { v: 'v1.3', d: '2026.11.01', items: ['처음 열 때 예시 숫자 없이 빈 화면으로 시작'] },
  { v: 'v1.2', d: '2026.11.01', items: ['식 속 숫자를 눌러 그 숫자만 고치기, 결과 위 식을 눌러 다시 고치기', '괄호 ( ) 키', '계산식 묶음 5가지: 여행·쇼핑·부동산·금융·직장인', '계산식 공유: 카톡으로 보내면 받은 사람이 눌러서 바로 넣기'] },
  { v: 'v1.0', d: '2026.10.31', items: ['계산기, 환율, 자주 쓰는 계산식', '같은 계산을 3번 하면 자주 쓰는 계산으로 자동 추천', '환율 자동 업데이트, 인터넷이 없으면 저장된 환율로 계산'] }
];

/* 업데이트 내용: 최근 3개만 펼치고 나머지는 '지난 업데이트 보기'로 접어 둬요 (개인정보가 너무 멀어지지 않게) */
const noteLis = () => NOTES.map(n => `<li><b>${esc(n.v)}</b><span>${esc(n.d)}</span><ul>${n.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`);
const noteOlds = () => { const o = noteLis().slice(3); return o.length ? `<details class="olds"><summary>지난 업데이트 보기 (${o.length}개)</summary><ul class="notes">${o.join('')}</ul></details>` : ''; };
try { const v = NATIVE && NATIVE.version(); if (v && /^\d+(\.\d+)*$/.test(v)) APP.version = v; } catch (e) { /* 웹 */ }
if (!APP.version) APP.version = /^\d+(\.\d+)*$/.test(BUILD) ? BUILD : NOTES[0].v.replace(/^v/, '');
APP.label = 'v' + APP.version;
const STORE = 'ganeum-v1';

/*ENGINE-START*/
/* ───── 계산 엔진: eval 없이 직접 해석하는 안전한 계산기 ───── */
class CalcError extends Error {}
const FN = { round: Math.round, floor: Math.floor, ceil: Math.ceil, abs: Math.abs, sqrt: Math.sqrt, min: Math.min, max: Math.max, '반올림': Math.round, '올림': Math.ceil, '내림': Math.floor };
const SYM = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^' };
const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const ID0 = /[\p{L}_□㎀-㏿]/u;
const ID1 = /[\p{L}\p{N}\p{M}_□㎀-㏿]/u;
const NUM = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;

function normalize(src) {
  return String(src)
    .replace(/[×✕✖∗＊]/g, '*').replace(/[÷／]/g, '/')
    .replace(/[−–—‒﹣－]/g, '-').replace(/＋/g, '+')
    .replace(/（/g, '(').replace(/）/g, ')').replace(/％/g, '%')
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
}

function tokenize(src) {
  const s = normalize(src), out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if ((c >= '0' && c <= '9') || c === '.') {
      const m = NUM.exec(s.slice(i));
      if (!m) throw new CalcError('숫자를 확인해 주세요');
      i += m[0].length;
      if (s[i] === '.') throw new CalcError('소수점이 두 번 들어갔어요');
      out.push({ t: 'n', v: parseFloat(m[0]), raw: m[0] });
      continue;
    }
    if ('+-*/^'.includes(c)) { out.push({ t: 'o', v: c }); i++; continue; }
    if ('()%,'.includes(c)) { out.push({ t: c }); i++; continue; }
    if (ID0.test(c)) {
      let j = i + 1;
      while (j < s.length && ID1.test(s[j])) j++;
      out.push({ t: 'id', v: s.slice(i, j) });
      i = j;
      continue;
    }
    throw new CalcError(`'${c}' 기호는 쓸 수 없어요`);
  }
  return out;
}

function parse(tokens) {
  let i = 0;
  const peek = () => tokens[i];
  const isOp = (t, ops) => !!t && t.t === 'o' && ops.includes(t.v);
  const close = () => { if (!(peek() && peek().t === ')')) throw new CalcError('괄호가 닫히지 않았어요'); i++; };
  function expr() {
    let n = term();
    while (isOp(peek(), '+-')) { const op = tokens[i++].v; n = { k: 'b', op, l: n, r: term() }; }
    return n;
  }
  function term() {
    let n = unary();
    for (;;) {
      const p = peek();
      if (isOp(p, '*/')) { i++; n = { k: 'b', op: p.v, l: n, r: unary() }; continue; }
      if (p && (p.t === '(' || p.t === 'n' || p.t === 'id')) {
        const pt = tokens[i - 1] && tokens[i - 1].t;
        const ok = p.t === '(' || (p.t === 'id' && (pt === 'n' || pt === ')' || pt === '%')) || (p.t === 'n' && (pt === ')' || pt === '%'));
        if (!ok) throw new CalcError('숫자나 이름 사이에 + − × ÷ 기호가 필요해요');
        n = { k: 'b', op: '*', l: n, r: unary() };
        continue;
      }
      return n;
    }
  }
  function unary() {
    const p = peek();
    if (isOp(p, '+-')) { i++; const a = unary(); return p.v === '-' ? { k: 'neg', a } : a; }
    return power();
  }
  function power() {
    const b = postfix();
    if (isOp(peek(), '^')) { i++; return { k: 'b', op: '^', l: b, r: unary() }; }
    return b;
  }
  function postfix() {
    let n = primary();
    while (peek() && peek().t === '%') { i++; n = { k: 'pct', a: n }; }
    return n;
  }
  function primary() {
    const p = tokens[i++];
    if (!p) throw new CalcError('식이 덜 끝났어요');
    if (p.t === 'n') return { k: 'n', v: p.v, raw: p.raw };
    if (p.t === 'id') {
      const f = p.v.toLowerCase();
      if (hasOwn(FN, f) && peek() && peek().t === '(') {
        i++;
        const args = [];
        if (!(peek() && peek().t === ')')) {
          args.push(expr());
          while (peek() && peek().t === ',') { i++; args.push(expr()); }
        }
        close();
        return { k: 'f', f, args };
      }
      return { k: 'v', name: p.v };
    }
    if (p.t === '(') { const n = expr(); close(); return n; }
    if (p.t === ')') throw new CalcError('괄호 짝이 맞지 않아요');
    throw new CalcError('식을 확인해 주세요');
  }
  if (!tokens.length) throw new CalcError('식이 비어 있어요');
  const ast = expr();
  if (i < tokens.length) throw new CalcError(tokens[i].t === ')' ? '괄호 짝이 맞지 않아요' : '식을 확인해 주세요');
  return ast;
}

/* 0.1 + 0.2 = 0.3 처럼 덧셈·뺄셈의 부동소수점 찌꺼기를 지운다 */
function fixAdd(v, a, b) {
  const m = Math.max(Math.abs(a), Math.abs(b));
  if (!isFinite(v) || m === 0 || v === 0) return v;
  const d = 14 - Math.floor(Math.log10(m));
  if (d <= 0 || d > 300) return v;
  const p = Math.pow(10, d), r = Math.round(v * p) / p;
  return isFinite(r) ? r : v;
}

function ev(n, vars) {
  switch (n.k) {
    case 'n': return n.v;
    case 'v': {
      if (!vars || !hasOwn(vars, n.name)) throw new CalcError(`‘${n.name}’ 값을 넣어 주세요`);
      const x = vars[n.name];
      if (typeof x !== 'number' || !isFinite(x)) throw new CalcError(`‘${n.name}’ 값을 넣어 주세요`);
      return x;
    }
    case 'neg': return -ev(n.a, vars);
    case 'pct': return ev(n.a, vars) / 100;
    case 'f': {
      if (!n.args.length) throw new CalcError('괄호 안에 값이 필요해요');
      return FN[n.f].apply(null, n.args.map(a => ev(a, vars)));
    }
    case 'b': {
      const l = ev(n.l, vars);
      if ((n.op === '+' || n.op === '-') && n.r.k === 'pct') {
        const d = l * ev(n.r.a, vars) / 100;
        return fixAdd(n.op === '+' ? l + d : l - d, l, d);
      }
      const r = ev(n.r, vars);
      switch (n.op) {
        case '+': return fixAdd(l + r, l, r);
        case '-': return fixAdd(l - r, l, r);
        case '*': return l * r;
        case '/': if (r === 0) throw new CalcError('0으로 나눌 수 없어요'); return l / r;
        case '^': return Math.pow(l, r);
      }
    }
  }
  throw new CalcError('식을 확인해 주세요');
}

function finish(x) {
  if (typeof x !== 'number' || isNaN(x)) throw new CalcError('계산할 수 없는 식이에요');
  if (!isFinite(x)) throw new CalcError('숫자가 너무 커요');
  const r = +x.toPrecision(15);
  return r === 0 ? 0 : r;
}

const _cache = new Map();
function compile(src) {
  let c = _cache.get(src);
  if (!c) {
    const ast = parse(tokenize(src)), vars = [];
    (function walk(n) {
      if (!n) return;
      if (n.k === 'v') { if (!vars.includes(n.name)) vars.push(n.name); return; }
      walk(n.l); walk(n.r); walk(n.a);
      if (n.args) n.args.forEach(walk);
    })(ast);
    c = { ast, vars };
    if (_cache.size > 300) _cache.clear();
    _cache.set(src, c);
  }
  return c;
}
function calc(src, vars) { return finish(ev(compile(src).ast, vars || {})); }

/* 아주 큰 수(15자리 넘음)는 보통 계산으로는 끝자리가 틀려서, 덧셈·뺄셈·곱셈·나누어떨어지는 나눗셈은
   자릿수 제한 없는 정수(BigInt)로 다시 계산해 정확한 값을 글자로 돌려준다. 못 하면 null */
function exactCalc(src) {
  if (typeof BigInt !== 'function') return null;
  const T = BigInt(10);
  const dec = (raw) => { const m = /^(\d*)(?:\.(\d*))?$/.exec(raw || ''); if (!m) return null; const f = m[2] || ''; return { i: BigInt((m[1] || '0') + f), s: f.length }; };
  const up = (a, s) => ({ i: a.i * T ** BigInt(s - a.s), s });
  const al = (a, b) => { const s = Math.max(a.s, b.s); return [up(a, s), up(b, s), s]; };
  const div = (a, b) => {
    if (b.i === BigInt(0)) return null;
    for (let k = 0; k <= 20; k++) { const num = a.i * T ** BigInt(b.s + k), den = b.i * T ** BigInt(a.s); if (num % den === BigInt(0)) return { i: num / den, s: k }; }
    return null;
  };
  const go = (n) => {
    if (!n) return null;
    switch (n.k) {
      case 'n': return dec(n.raw);
      case 'neg': { const a = go(n.a); return a && { i: -a.i, s: a.s }; }
      case 'pct': { const a = go(n.a); return a && { i: a.i, s: a.s + 2 }; }
      case 'b': {
        const l = go(n.l); if (!l) return null;
        if ((n.op === '+' || n.op === '-') && n.r.k === 'pct') {
          const q = go(n.r.a); if (!q) return null;
          const d = { i: l.i * q.i, s: l.s + q.s + 2 }, [x, y, s] = al(l, d);
          return { i: n.op === '+' ? x.i + y.i : x.i - y.i, s };
        }
        const r = go(n.r); if (!r) return null;
        if (n.op === '+' || n.op === '-') { const [x, y, s] = al(l, r); return { i: n.op === '+' ? x.i + y.i : x.i - y.i, s }; }
        if (n.op === '*') return { i: l.i * r.i, s: l.s + r.s };
        if (n.op === '/') return div(l, r);
        if (n.op === '^' && r.s === 0 && r.i >= BigInt(0) && r.i <= BigInt(64)) return { i: l.i ** r.i, s: l.s * Number(r.i) };
        return null;
      }
    }
    return null;
  };
  let v;
  try { v = go(compile(src).ast); } catch (e) { return null; }
  if (!v) return null;
  const neg = v.i < BigInt(0); let d = (neg ? -v.i : v.i).toString();
  if (v.s > 0) { d = d.padStart(v.s + 1, '0'); d = d.slice(0, -v.s) + '.' + d.slice(-v.s); d = d.replace(/0+$/, '').replace(/\.$/, ''); }
  if (d.replace('.', '').length > 40) return null;
  return (neg && d !== '0' ? '-' : '') + d;
}

/* 입력 중인 식: 끝의 연산자를 떼고, 괄호를 닫아서 미리 계산 */
function tryEval(s) {
  if (!s) return null;
  let t = s.replace(/[+\-*/^(.]+$/, '');
  if (!t || t === '-') return null;
  const open = (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
  if (open > 0) t += ')'.repeat(open);
  try { return calc(t); } catch (e) { return null; }
}

/* 키패드 입력 규칙 (null = 무시) */
function applyKey(s, k) {
  const last = s.slice(-1);
  const curNum = () => (s.match(/[0-9.]*$/) || [''])[0];
  const openCount = t => (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
  /* ( ) 한 키: 열린 괄호가 있고 숫자 뒤면 닫고, 아니면 연다 */
  if (k === '()') k = openCount(s) > 0 && /[0-9)%]/.test(last) ? ')' : '(';
  if (k === '(') {
    if (last === '.') s = s.slice(0, -1);
    return /[0-9)%]$/.test(s) ? s + '*(' : s + '(';
  }
  if (k === ')') {
    if (last === '.') s = s.slice(0, -1);
    return openCount(s) > 0 && /[0-9)%]$/.test(s) ? s + ')' : null;
  }
  if (/^\d$/.test(k) || k === '00') {
    if (last === ')' || last === '%') s += '*';
    const c = curNum();
    if (k === '00' && (c === '' || c === '0')) k = '0';
    if (c === '0') { if (k === '0') return s; s = s.slice(0, -1); }
    if (c.replace('.', '').length + k.length > 15) return null;
    return s + k;
  }
  if (k === '.') {
    const c = curNum();
    if (c.includes('.')) return null;
    if (last === ')' || last === '%') s += '*';
    return s + (c === '' ? '0.' : '.');
  }
  if ('+-*/'.includes(k) && k.length === 1) {
    if (s === '') return k === '-' ? '-' : null;
    if (last === '(') return k === '-' ? s + '-' : null;
    if ('+-*/'.includes(last)) {
      if (k === '-' && (last === '*' || last === '/')) return s + '-';
      const base = s.replace(/[+\-*/]+$/, '');
      if (base === '' || base.slice(-1) === '(') return k === '-' ? base + '-' : null;
      return base + k;
    }
    if (last === '.') s = s.slice(0, -1);
    return s + k;
  }
  if (k === '%') {
    if (/[0-9)]/.test(last)) return s + '%';
    if (last === '.') return s.slice(0, -1) + '%';
    return null;
  }
  return null;
}

/* ───── 숫자 표시 ───── */
const NF = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 10 });
function fmt(x) {
  if (x == null || !isFinite(x)) return '–';
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e16 || a < 1e-10)) { /* 아주 크거나 작은 수: 1e45 대신 '9.99999 × 10⁴⁵'처럼 보여 줘요 */
    const m = x.toExponential(5).match(/^(-?[\d.]+)e([+-]\d+)$/);
    if (!m) return String(x);
    const sup = String(+m[2]).replace(/[-\d]/g, c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]);
    return m[1].replace(/\.?0+$/, '').replace(/^-/, '−') + ' × 10' + sup;
  }
  return NF.format(x).replace(/^-/, '−');
}
/* 계산식 결과는 1,000이 넘으면 소수 둘째 자리까지만 보여 줘요 (이어서 계산하는 값은 그대로) */
const short2 = x => (isFinite(x) && Math.abs(x) >= 1000 && Math.abs(x) < 1e13 ? Math.round(x * 100) / 100 : x);
function fmtMoney(x, d) {
  if (x == null || !isFinite(x)) return '–';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e16) return fmt(x);
  if (a < 1) return x.toLocaleString('ko-KR', { maximumSignificantDigits: 3 }).replace(/^-/, '−');
  const p = Math.pow(10, d), r = Math.round(x * p) / p;
  const frac = d > 0 && Math.abs(r - Math.round(r)) > 1e-9;
  return r.toLocaleString('ko-KR', { minimumFractionDigits: frac ? d : 0, maximumFractionDigits: d }).replace(/^-/, '−');
}
function groupNum(t) {
  const m = /^(\d*)(\.\d*)?([eE].*)?$/.exec(t);
  if (!m) return t;
  const ip = m[1].length > 3 ? m[1].replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m[1];
  return ip + (m[2] || '') + (m[3] ? m[3].replace('-', '−').replace('+', '') : '');
}
/* 받침이 있으면 '을', 없으면 '를' (숫자·영어 끝도 읽는 소리로) */
function eul(w) {
  const t = String(w).trim().replace(/[\s'"’‘)\]]+$/, ''), c = t.slice(-1);
  if (!c) return '을';
  const code = c.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 ? '을' : '를';
  if (/\d/.test(c)) return '013678'.includes(c) ? '을' : '를';
  if (/[a-z]/i.test(c)) return 'lmnr'.includes(c.toLowerCase()) ? '을' : '를';
  return '을';
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
/* 내부 식(12900*3) → 보기 좋은 식(12,900×3) */
function prettyExpr(s, html) {
  let out = '', m;
  const re = /(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)|([+\-*/^])|([\s\S])/g;
  while ((m = re.exec(s))) {
    if (m[1]) out += groupNum(m[1]);
    else if (m[2]) out += html ? '<span class="op">' + SYM[m[2]] + '</span>' : SYM[m[2]];
    else out += html ? esc(m[3]) : m[3];
  }
  return out;
}
/* 프리셋 계산식 → 띄어쓰기 맞춘 보기 좋은 식 */
function prettyFormula(f) {
  let toks;
  try { toks = tokenize(f); } catch (e) { return String(f); }
  let out = '', prev = null;
  for (const t of toks) {
    if (t.t === 'n') out += fmt(t.v);
    else if (t.t === 'id') out += t.v;
    else if (t.t === 'o') {
      const unary = (t.v === '-' || t.v === '+') && (!prev || prev.t === 'o' || prev.t === '(' || prev.t === ',');
      out += unary ? SYM[t.v] : ' ' + SYM[t.v] + ' ';
    } else if (t.t === ',') out += ', ';
    else out += t.t;
    prev = t;
  }
  return out.replace(/\s+/g, ' ').trim();
}
/* 1234567 → 123만 4,567 */
function korUnits(x) {
  if (x == null || !isFinite(x)) return '';
  const n = Math.floor(Math.abs(x));
  if (n < 10000 || n >= 1e16) return '';
  const U = ['', '만', '억', '조'], parts = [];
  let v = n, i = 0;
  while (v > 0 && i < U.length) {
    const c = v % 10000;
    if (c) parts.unshift(c.toLocaleString('ko-KR') + U[i]);
    v = Math.floor(v / 10000); i++;
  }
  return (x < 0 ? '−' : '') + parts.join(' ');
}
/*ENGINE-END*/

/* ───── 통화 [이름, 국기, 소수 자릿수, 원화 표시 단위] ───── */
const CUR = {
  KRW: ['한국 원', '🇰🇷', 0, 1], USD: ['미국 달러', '🇺🇸', 2, 1], JPY: ['일본 엔', '🇯🇵', 0, 100], EUR: ['유로', '🇪🇺', 2, 1], CNY: ['중국 위안', '🇨🇳', 2, 1],
  HKD: ['홍콩 달러', '🇭🇰', 2, 1], TWD: ['대만 달러', '🇹🇼', 2, 1], VND: ['베트남 동', '🇻🇳', 0, 100], THB: ['태국 바트', '🇹🇭', 2, 1], PHP: ['필리핀 페소', '🇵🇭', 2, 1],
  SGD: ['싱가포르 달러', '🇸🇬', 2, 1], MYR: ['말레이시아 링깃', '🇲🇾', 2, 1], IDR: ['인도네시아 루피아', '🇮🇩', 0, 100], GBP: ['영국 파운드', '🇬🇧', 2, 1], AUD: ['호주 달러', '🇦🇺', 2, 1],
  CAD: ['캐나다 달러', '🇨🇦', 2, 1], NZD: ['뉴질랜드 달러', '🇳🇿', 2, 1], CHF: ['스위스 프랑', '🇨🇭', 2, 1], INR: ['인도 루피', '🇮🇳', 2, 1], MNT: ['몽골 투그릭', '🇲🇳', 0, 1],
  AED: ['UAE 디르함', '🇦🇪', 2, 1], TRY: ['튀르키예 리라', '🇹🇷', 2, 1], RUB: ['러시아 루블', '🇷🇺', 2, 1], MXN: ['멕시코 페소', '🇲🇽', 2, 1], BRL: ['브라질 헤알', '🇧🇷', 2, 1],
  SEK: ['스웨덴 크로나', '🇸🇪', 2, 1], NOK: ['노르웨이 크로네', '🇳🇴', 2, 1], DKK: ['덴마크 크로네', '🇩🇰', 2, 1], CZK: ['체코 코루나', '🇨🇿', 2, 1], HUF: ['헝가리 포린트', '🇭🇺', 0, 1],
  PLN: ['폴란드 즈워티', '🇵🇱', 2, 1], KHR: ['캄보디아 리엘', '🇰🇭', 0, 100], LAK: ['라오스 킵', '🇱🇦', 0, 100], MOP: ['마카오 파타카', '🇲🇴', 2, 1], UZS: ['우즈베키스탄 숨', '🇺🇿', 0, 100],
  KZT: ['카자흐스탄 텡게', '🇰🇿', 2, 1], NPR: ['네팔 루피', '🇳🇵', 2, 1], LKR: ['스리랑카 루피', '🇱🇰', 2, 1], MMK: ['미얀마 짯', '🇲🇲', 0, 1], ILS: ['이스라엘 셰켈', '🇮🇱', 2, 1],
  SAR: ['사우디 리얄', '🇸🇦', 2, 1], QAR: ['카타르 리얄', '🇶🇦', 2, 1], EGP: ['이집트 파운드', '🇪🇬', 2, 1], ZAR: ['남아공 랜드', '🇿🇦', 2, 1], CLP: ['칠레 페소', '🇨🇱', 0, 1],
  ARS: ['아르헨티나 페소', '🇦🇷', 2, 1], PEN: ['페루 솔', '🇵🇪', 2, 1], COP: ['콜롬비아 페소', '🇨🇴', 0, 1], ISK: ['아이슬란드 크로나', '🇮🇸', 0, 1]
};
/* 나라·도시 이름으로 통화 찾기 (통화 이름에 나라가 없거나 여러 나라가 같이 쓰는 통화) */
const CUR_LAND = {
  EUR: '유럽 핀란드 독일 프랑스 이탈리아 스페인 네덜란드 벨기에 오스트리아 포르투갈 그리스 아일랜드 룩셈부르크 모나코 슬로바키아 슬로베니아 에스토니아 라트비아 리투아니아 몰타 크로아티아 키프로스 불가리아 바티칸 산마리노 안도라 몬테네그로 코소보 파리 로마 바르셀로나 헬싱키',
  USD: '미국 하와이 괌 사이판 에콰도르 엘살바도르 파나마 푸에르토리코 동티모르 뉴욕',
  KRW: '한국 대한민국', JPY: '일본 도쿄 오사카 교토 후쿠오카 삿포로 오키나와', CNY: '중국 상하이 베이징 칭다오',
  VND: '베트남 다낭 하노이 호치민 나트랑 푸꾸옥', THB: '태국 방콕 푸켓 치앙마이 파타야', PHP: '필리핀 세부 보라카이 마닐라 보홀',
  IDR: '인도네시아 발리 자카르타', MYR: '말레이시아 코타키나발루 쿠알라룸푸르', SGD: '싱가포르', HKD: '홍콩', TWD: '대만 타이베이 가오슝',
  GBP: '영국 잉글랜드 스코틀랜드 런던', CHF: '스위스 리히텐슈타인', AUD: '호주 시드니', NZD: '뉴질랜드', CAD: '캐나다 밴쿠버',
  AED: '아랍에미리트 두바이 아부다비', TRY: '튀르키예 터키 이스탄불', ZAR: '남아프리카공화국', SAR: '사우디아라비아', DKK: '덴마크 그린란드',
  CZK: '체코 프라하', HUF: '헝가리 부다페스트', MOP: '마카오', LAK: '라오스 비엔티안', KHR: '캄보디아 씨엠립', MNT: '몽골 울란바토르'
};
/* 인터넷이 없을 때 쓰는 저장 환율 (1달러 기준, 2026-10-30 09:02 KST) */
const RATE_SNAPSHOT = { at: 1793318551000, src: 'er', r: {
  USD: 1, KRW: 1338.041489, JPY: 157.881601, EUR: 0.895934, CNY: 6.676858, HKD: 7.846081, TWD: 32.55178, VND: 25792.38678, THB: 33.734156, PHP: 63.813809,
  SGD: 1.280873, MYR: 4.059557, IDR: 18150.373413, GBP: 0.749154, AUD: 1.422859, CAD: 1.398868, NZD: 1.777818, CHF: 0.826113, INR: 95.292116, MNT: 3612.300435,
  AED: 3.6725, TRY: 49.917487, RUB: 80.572954, MXN: 18.833591, BRL: 5.362061, SEK: 9.866495, NOK: 9.266066, DKK: 6.71395, CZK: 21.827169, HUF: 327.833216,
  PLN: 3.937333, KHR: 4066.609151, LAK: 22371.798811, MOP: 8.081468, UZS: 11986.508283, KZT: 452.944731, NPR: 152.471738, LKR: 332.165068, MMK: 2098.455541, ILS: 3.115141,
  SAR: 3.75, QAR: 3.64, EGP: 56.042101, ZAR: 16.618705, CLP: 987.71255, ARS: 1539.593, PEN: 3.4535, COP: 3164.112219, ISK: 121.942023
} };
/* 환율 받는 곳 (앞에서부터 차례로 시도) */
const readFa = j => {
  if (!j || !j.usd) return null;
  const r = { USD: 1 };
  for (const k in j.usd) { const K = k.toUpperCase(); if (hasOwn(CUR, K)) r[K] = j.usd[k]; }
  return { r, at: Date.parse(j.date + 'T00:00:00Z') || Date.now() };
};
const RATE_SOURCES = [
  { id: 'er', url: 'https://open.er-api.com/v6/latest/USD', read: j => (j && j.result === 'success' && j.rates) ? { r: j.rates, at: j.time_last_update_unix * 1000 } : null },
  { id: 'fa', url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json', read: readFa },
  { id: 'fa', url: 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json', read: readFa }
];

/* 폰 시간대 → 그 나라 통화 (해외에 가면 환율 탭 맨 위에 넣어 줘요) */
const TZ_CUR = { 'Asia/Tokyo': 'JPY', 'Asia/Shanghai': 'CNY', 'Asia/Chongqing': 'CNY', 'Asia/Harbin': 'CNY', 'Asia/Urumqi': 'CNY', 'Asia/Hong_Kong': 'HKD', 'Asia/Taipei': 'TWD',
  'Asia/Ho_Chi_Minh': 'VND', 'Asia/Saigon': 'VND', 'Asia/Bangkok': 'THB', 'Asia/Manila': 'PHP', 'Asia/Singapore': 'SGD', 'Asia/Kuala_Lumpur': 'MYR', 'Asia/Kuching': 'MYR',
  'Asia/Jakarta': 'IDR', 'Asia/Makassar': 'IDR', 'Asia/Jayapura': 'IDR', 'Asia/Pontianak': 'IDR', 'Europe/London': 'GBP', 'Pacific/Auckland': 'NZD', 'Europe/Zurich': 'CHF',
  'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Ulaanbaatar': 'MNT', 'Asia/Dubai': 'AED', 'Europe/Istanbul': 'TRY', 'Europe/Moscow': 'RUB', 'America/Mexico_City': 'MXN',
  'America/Cancun': 'MXN', 'America/Tijuana': 'MXN', 'America/Sao_Paulo': 'BRL', 'Europe/Stockholm': 'SEK', 'Europe/Oslo': 'NOK', 'Europe/Copenhagen': 'DKK', 'Europe/Prague': 'CZK',
  'Europe/Budapest': 'HUF', 'Europe/Warsaw': 'PLN', 'Asia/Phnom_Penh': 'KHR', 'Asia/Vientiane': 'LAK', 'Asia/Macau': 'MOP', 'Asia/Tashkent': 'UZS', 'Asia/Samarkand': 'UZS',
  'Asia/Almaty': 'KZT', 'Asia/Kathmandu': 'NPR', 'Asia/Colombo': 'LKR', 'Asia/Yangon': 'MMK', 'Asia/Rangoon': 'MMK', 'Asia/Jerusalem': 'ILS', 'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR',
  'Africa/Cairo': 'EGP', 'Africa/Johannesburg': 'ZAR', 'America/Santiago': 'CLP', 'America/Argentina/Buenos_Aires': 'ARS', 'America/Buenos_Aires': 'ARS', 'America/Lima': 'PEN',
  'America/Bogota': 'COP', 'Atlantic/Reykjavik': 'ISK', 'Pacific/Honolulu': 'USD', 'Pacific/Guam': 'USD', 'Pacific/Saipan': 'USD', 'America/Toronto': 'CAD', 'America/Vancouver': 'CAD',
  'America/Edmonton': 'CAD', 'America/Winnipeg': 'CAD', 'America/Halifax': 'CAD', 'America/Montreal': 'CAD' };
const EURO_TZ = ['Paris', 'Berlin', 'Rome', 'Madrid', 'Amsterdam', 'Brussels', 'Vienna', 'Lisbon', 'Athens', 'Dublin', 'Helsinki', 'Luxembourg', 'Monaco', 'Bratislava', 'Ljubljana', 'Tallinn', 'Riga', 'Vilnius', 'Malta', 'Zagreb', 'Nicosia', 'Vatican', 'San_Marino', 'Andorra'];
function tzCode() {
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ['', '']; }
  let c = TZ_CUR[tz];
  if (!c && /^Europe\//.test(tz) && EURO_TZ.includes(tz.slice(7))) c = 'EUR';
  if (!c && /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana\/.+|Kentucky\/.+)$/.test(tz)) c = 'USD';
  if (!c && /^Australia\//.test(tz)) c = 'AUD';
  return [tz, c || ''];
}

/* 주유 계산: 기름값을 매번 보고 넣는 계산은 바로 창을 열고, 결과에 단위를 붙여요 */
const BUILTIN_ASK = { 'b-fuel': 'km', 'b-fuel2': '원', 'b-eff': 'km/L' };
const BUILTIN = [
  { id: 'b-vat', name: '부가세 포함', f: '금액 × 1.1', pin: true },
  { id: 'b-net', name: '부가세 빼기', f: '금액 ÷ 1.1', pin: true, note: '부가세 10%를 뺀 공급가액' },
  { id: 'b-off', name: '할인가', f: '가격 × (1 − 할인율 ÷ 100)', vals: { '할인율': 30 }, chip: '할인 {할인율}%', pin: true },
  { id: 'b-split', name: 'N빵', f: '금액 ÷ 인원', vals: { '인원': 4 }, chip: 'N빵 ÷{인원}', pin: true },
  { id: 'b-py', name: '평 → 제곱미터', f: '평 × 3.305785', pin: true },
  { id: 'b-m2', name: '제곱미터 → 평', f: '제곱미터 × 0.3025', pin: false },
  { id: 'b-chg', name: '증감률 %', f: '(이후 − 이전) ÷ 이전 × 100', order: ['이전', '이후'], pin: false, note: '이전 값보다 몇 % 오르거나 내렸는지' },
  { id: 'b-unit', name: '100g당 가격', f: '가격 ÷ 용량 × 100', vals: { '용량': 500 }, chip: '100g당 ({용량}g)', pin: false, note: 'ml로 넣어도 똑같이 계산돼요' },
  { id: 'b-tip', name: '팁 포함', f: '금액 × (1 + 팁 ÷ 100)', vals: { '팁': 15 }, chip: '팁 {팁}%', pin: false },
  { id: 'b-int', dp: 0, name: '예금 이자', f: '원금 × 연이율 ÷ 100 × 개월 ÷ 12 × 0.846', vals: { '연이율': 3, '개월': 12 }, chip: '이자 {연이율}% {개월}개월', pin: false, note: '단리, 이자소득세 15.4%를 뺀 금액' },
  { id: 'b-fuel', dp: 0, name: '주유하면 몇 km 늘어날까', f: '금액 ÷ 기름값 × 연비', vals: { '기름값': 1790, '연비': 13.6 }, chip: '⛽ 주유하면 몇 km', pin: true, note: '주유할 금액과 기름값(1L 가격)을 넣으면 계기판 거리가 몇 km 늘어날지 나와요. 기름값·연비는 한 번 고치면 기억해요' },
  { id: 'b-fuel2', dp: 0, name: '갈 거리 → 주유 금액', f: '거리 ÷ 연비 × 기름값', order: ['거리', '기름값', '연비'], vals: { '기름값': 1790, '연비': 13.6 }, chip: '⛽ 얼마 넣지', pin: false, note: '갈 거리(km)를 넣으면 넣어야 할 금액(원)이 나와요' },
  { id: 'b-eff', dp: 1, name: '계기판으로 연비 구하기', f: '(주유후 − 주유전) ÷ (금액 ÷ 기름값)', order: ['주유전', '주유후', '금액', '기름값'], vals: { '기름값': 1790 }, pin: false, note: '주유 전·후 계기판의 갈 수 있는 거리(km)와 넣은 금액을 넣으면 연비(km/L)가 나와요. 구한 연비는 주유 계산에 저절로 들어가요' }
];
const FUEL_IDS = ['b-fuel', 'b-fuel2', 'b-eff'];

/* ───── 프리셋 묶음 (눌러서 한 번에 넣기) ───── */
const PACKS = [
  { id: 'trip', name: '여행', desc: '°F·mi·lb 같은 해외 단위', items: [
    { id: 'k-f2c', name: '화씨 → 섭씨', f: '(화씨 − 32) × 5 ÷ 9' },
    { id: 'k-c2f', name: '섭씨 → 화씨', f: '섭씨 × 9 ÷ 5 + 32' },
    { id: 'k-mi', name: 'mi → km', f: 'mi × 1.609344' },
    { id: 'k-lb', name: 'lb → kg', f: '파운드 × 0.45359237' },
    { id: 'k-oz', name: 'oz → g', f: '온스 × 28.349523' },
    { id: 'k-in', name: '인치 → cm', f: '인치 × 2.54' },
    { id: 'k-gal', name: 'gal → L', f: 'gal × 3.785412', note: '미국 gal 기준' }
  ] },
  { id: 'unit', name: '한국 단위', desc: '근·돈·평·인치를 g·㎡·cm로, 거꾸로도', items: [
    { id: 'k-geun', name: '근 → g (고기)', f: '근 × 600', note: '고기 한 근 = 600g' },
    { id: 'k-g2geun', name: 'g → 근 (고기)', f: '그램 ÷ 600' },
    { id: 'k-geunv', name: '근 → g (채소·과일)', f: '근 × 375', note: '채소·과일 한 근 = 375g' },
    { id: 'k-don', name: '돈 → g (금)', f: '돈 × 3.75', note: '금 한 돈 = 3.75g' },
    { id: 'k-g2don', name: 'g → 돈 (금)', f: '그램 ÷ 3.75' },
    { id: 'k-cm2in', name: 'cm → 인치', f: '센티 ÷ 2.54', note: 'TV·모니터·바지 사이즈' },
    { id: 'k-km2mi', name: 'km → mi', f: 'km ÷ 1.609344' },
    { id: 'k-kg2lb', name: 'kg → lb', f: '킬로그램 ÷ 0.45359237' }
  ] },
  { id: 'shop', name: '쇼핑', desc: '개당 가격, 할인에 추가 할인', items: [
    { id: 'k-each', name: '개당 가격', f: '가격 ÷ 개수' },
    { id: 'k-dd', name: '할인 + 추가 할인', f: '가격 × (1 − 할인율 ÷ 100) × (1 − 추가할인 ÷ 100)', vals: { '할인율': 30, '추가할인': 10 }, chip: '할인 {할인율}%+{추가할인}%', note: '30% 할인 뒤 10% 더 할인하면 40%가 아니라 37% 할인이에요' },
    { id: 'k-rate', name: '몇 % 할인인지', f: '(정가 − 판매가) ÷ 정가 × 100', order: ['정가', '판매가'] },
    { id: 'k-pt', name: '적립 빼면 실제 가격', f: '가격 × (1 − 적립률 ÷ 100)', vals: { '적립률': 5 }, chip: '적립 {적립률}% 빼면' },
    { id: 'k-2p1', name: '2+1 한 개 값', f: '가격 × 2 ÷ 3', note: '한 개 가격을 넣으면 3개 살 때 한 개당 값' }
  ] },
  { id: 'home', name: '부동산', desc: '보증금↔월세 전환, 평당 가격', items: [
    { id: 'k-j2w', dp: 0, name: '보증금 → 월세', f: '보증금 × 전환율 ÷ 100 ÷ 12', note: '전환율(%)은 계약마다 달라요. 법정 상한은 한국은행 기준금리 + 2%' },
    { id: 'k-w2j', dp: 0, name: '월세 → 보증금', f: '월세 × 12 ÷ 전환율 × 100', note: '월세를 보증금으로 바꾸면 얼마인지' },
    { id: 'k-ppy', name: '평당 가격', f: '가격 ÷ 평' }
  ] },
  { id: 'money', name: '금융', desc: '대출 월 상환액, 적금 만기, 할부', items: [
    { id: 'k-loan', dp: 0, name: '대출 월 상환액', f: '대출금 × 연이율 ÷ 1200 × (1 + 연이율 ÷ 1200) ^ 개월 ÷ ((1 + 연이율 ÷ 1200) ^ 개월 − 1)', vals: { '연이율': 4, '개월': 360 }, chip: '대출 {연이율}% {개월}개월', note: '원리금균등, 매달 같은 금액을 갚는 방식' },
    { id: 'k-sav', dp: 0, name: '적금 만기 금액', f: '월납입 × 개월 + 월납입 × 개월 × (개월 + 1) ÷ 2 × 연이율 ÷ 1200 × 0.846', vals: { '연이율': 3.5, '개월': 12 }, chip: '적금 {연이율}% {개월}개월', note: '단리, 이자소득세 15.4%를 뺀 금액' },
    { id: 'k-yld', name: '수익률 %', f: '(판매가 − 구매가) ÷ 구매가 × 100', order: ['구매가', '판매가'] },
    { id: 'k-inst', dp: 0, name: '할부 한 달 금액', f: '금액 ÷ 개월', vals: { '개월': 3 }, chip: '{개월}개월 할부', note: '무이자 할부 기준' }
  ] },
  { id: 'work', name: '직장인', desc: '시급↔월급, 일당, 연장 수당', items: [
    { id: 'k-h2m', dp: 0, name: '시급 → 월급', f: '시급 × 209', note: '주 40시간 + 주휴수당, 한 달 209시간 기준' },
    { id: 'k-m2h', dp: 0, name: '월급 → 시급', f: '월급 ÷ 209', note: '한 달 209시간 기준' },
    { id: 'k-y2m', dp: 0, name: '연봉 → 월급', f: '연봉 ÷ 12', note: '세금·4대보험을 빼기 전 금액' },
    { id: 'k-day', dp: 0, name: '일당', f: '시급 × 시간', vals: { '시간': 8 }, chip: '일당 {시간}시간' },
    { id: 'k-ot', dp: 0, name: '연장 근무 수당', f: '시급 × 1.5 × 시간', vals: { '시간': 2 }, chip: '연장 {시간}시간', note: '시급의 1.5배' }
  ] }
];

const sv = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  star: sv('<path d="M12 3.6l2.55 5.17 5.7.83-4.12 4.02.97 5.68L12 16.6l-5.1 2.7.97-5.68L3.75 9.6l5.7-.83z"/>'),
  edit: sv('<path d="M4 20h4.2L19.3 8.9a2.2 2.2 0 0 0-3.1-3.1L5 16.9V20z"/><path d="M14.5 7.5l3 3"/>'),
  swap: sv('<path d="M7 4L3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"/>'),
  up: sv('<path d="M12 19V5M6 11l6-6 6 6"/>', 2.2),
  down: sv('<path d="M12 5v14M6 13l6 6 6-6"/>', 2.2),
  top: sv('<path d="M5 4h14M12 20V9M6 14l6-6 6 6"/>', 2.2),
  plus: sv('<path d="M12 5v14M5 12h14"/>', 2.2),
  share: sv('<path d="M12 14.5V3.5M7.5 8L12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/>'),
  check: sv('<path d="M5 12.5l4.2 4.2L19 7"/>', 2.8)
};
const CLOSE = `<button class="iconbtn x" type="button" data-act="close" aria-label="닫기">${ICON.x}</button>`;

/* ───── 상태 저장·불러오기 (이 폰에만 저장) ───── */
const clone = o => JSON.parse(JSON.stringify(o));
function defaults() {
  return {
    v: 1, tab: 'calc',
    calc: { expr: '', done: false, prev: null },
    fx: { list: ['KRW', 'USD', 'EUR'], active: 'USD', expr: '', done: false },
    cx: { on: true, from: 'KRW', to: 'USD' },
    my: {}, /* 내 환율: { USD: 1420 } = 1 USD를 1,420원에 바꿈 (엔처럼 100 단위로 보는 돈은 100 JPY 값) */
    rates: { r: clone(RATE_SNAPSHOT.r), at: RATE_SNAPSHOT.at, src: RATE_SNAPSHOT.src, got: 0 },
    presets: clone(BUILTIN), learned: {}, hist: [], fxHist: [], tz: '', upd: 0, bi: 2,
    budget: { on: false, total: 0, cur: 'USD', until: '', spent: [] }
  };
}
const HIST_MAX = 200;
const BG_MAX = 300; /* 여행 예산의 지출 기록은 300개까지 */
const PRESET_MAX = 500; /* 계산식은 500개까지 (넘게 넣으려 하면 알려 드려요. 불러올 때 잘라 내 지워지는 일이 없게) */
function presetRoom(n) {
  if (S.presets.length + (n || 1) <= PRESET_MAX) return true;
  toast(`계산식은 ${PRESET_MAX}개까지 저장할 수 있어요. 안 쓰는 계산식을 지운 뒤 넣어 주세요`);
  return false;
}
const MEMO_MAX = 30;
/* 지출 하나: a 금액, c 통화, t 시각, m 메모, b·bc 쓸 때 환율로 바꾼 예산 통화 금액 (환율이 바뀌어도 쓴 돈은 그대로) */
function spendClean(x) {
  const o = { a: +x.a, c: x.c, t: Number.isFinite(+x.t) ? +x.t : 0 };
  if (typeof x.m === 'string' && x.m.trim()) o.m = x.m.trim().slice(0, MEMO_MAX);
  if (typeof x.b === 'number' && isFinite(x.b) && x.b > 0 && hasOwn(CUR, x.bc)) { o.b = x.b; o.bc = x.bc; }
  return o;
}
let loadBad = false;
function load() {
  const o = defaults();
  let s = null;
  let raw = null;
  /* 저장된 기록을 읽지 못하면 원본을 따로 남겨 두고 알려 드려요 (그냥 덮어쓰지 않게) */
  const bad = () => { loadBad = true; try { localStorage.setItem(STORE + '-bad', raw); } catch (e) { /* 무시 */ } };
  try { raw = localStorage.getItem(STORE) || localStorage.getItem('ddoksem-v1'); s = JSON.parse(raw || 'null'); } catch (e) { s = null; }
  if (!s || s.v !== 1) { if (raw) bad(); return o; }
  try {
    if (['calc', 'fx', 'preset'].includes(s.tab)) o.tab = s.tab;
    if (s.budget && typeof s.budget === 'object') {
      const b = s.budget, cur = hasOwn(CUR, b.cur) ? b.cur : 'KRW';
      const total = +b.total;
      const spent = Array.isArray(b.spent) ? b.spent.filter(x => x && isFinite(+x.a) && +x.a > 0 && hasOwn(CUR, x.c)).slice(0, BG_MAX)
        .map(spendClean) : [];
      o.budget = { on: !!b.on, total: isFinite(total) && total > 0 ? Math.min(total, 1e12) : 0, cur: cur, until: /^\d{4}-\d{2}-\d{2}$/.test(b.until || '') ? b.until : '', spent: spent };
    }
    if (s.calc && typeof s.calc.expr === 'string') {
      const pv = s.calc.prev;
      o.calc = { expr: s.calc.expr.slice(0, 120), done: !!s.calc.done, prev: pv && (typeof pv.e === 'string' || typeof pv.l === 'string') ? pv : null };
    }
    if (s.fx && Array.isArray(s.fx.list)) {
      const list = s.fx.list.filter(c => hasOwn(CUR, c));
      if (list.length) {
        o.fx.list = list;
        o.fx.active = list.includes(s.fx.active) ? s.fx.active : list[0];
        o.fx.expr = typeof s.fx.expr === 'string' ? s.fx.expr.slice(0, 120) : '';
        o.fx.done = !!s.fx.done;
      }
    }
    if (s.cx && hasOwn(CUR, s.cx.from) && hasOwn(CUR, s.cx.to)) o.cx = { on: s.cx.on !== false, from: s.cx.from, to: s.cx.to };
    if (s.my && typeof s.my === 'object') Object.keys(s.my).forEach(c => { const v = s.my[c]; if (c !== 'KRW' && hasOwn(CUR, c) && typeof v === 'number' && isFinite(v) && v > 0) o.my[c] = v; });
    if (s.rates && s.rates.r && typeof s.rates.r === 'object' && s.rates.r.KRW > 0 && s.rates.r.USD > 0 && Number.isFinite(s.rates.at) && s.rates.at >= o.rates.at && s.rates.at <= Date.now() + 864e5 && Object.keys(s.rates.r).every(k => { const v = s.rates.r[k]; return typeof v === 'number' && isFinite(v) && v > 0; })) o.rates = s.rates;
    if (Array.isArray(s.presets)) o.presets = s.presets.filter(p => p && typeof p.f === 'string' && typeof p.name === 'string' && typeof p.id === 'string').slice(0, PRESET_MAX);
    if (s.learned && typeof s.learned === 'object' && !Array.isArray(s.learned)) { o.learned = {}; Object.keys(s.learned).slice(0, 300).forEach(k => { const L = s.learned[k]; if (k.length <= 160 && k !== '__proto__' && L && typeof L === 'object' && Number.isFinite(L.n) && Number.isFinite(L.t)) o.learned[k] = L; }); }
    if (Array.isArray(s.hist)) o.hist = s.hist.filter(h => h && typeof h.r === 'number').slice(-HIST_MAX);
    if (Array.isArray(s.fxHist)) o.fxHist = s.fxHist.filter(h => h && typeof h.a === 'number' && isFinite(h.a) && hasOwn(CUR, h.c)).slice(0, 12);
    if (typeof s.tz === 'string') o.tz = s.tz.slice(0, 60);
    o.presets.forEach(p => { if (p.id === 'b-py' && p.name === '평 → ㎡') p.name = '평 → 제곱미터'; if (p.id === 'b-m2' && p.name === '㎡ → 평') p.name = '제곱미터 → 평'; });
    if (typeof s.upd === 'number') o.upd = s.upd;
    /* 새로 생긴 기본 계산식(주유)은 기존 사용자에게 한 번만 넣어요. 지운 뒤엔 다시 넣지 않아요 */
    if (!(s.bi >= 2) && o.presets.length < PRESET_MAX) BUILTIN.forEach(b => { if (FUEL_IDS.includes(b.id) && !o.presets.find(p => p.id === b.id)) o.presets.push(clone(b)); });
  } catch (e) { bad(); return defaults(); }
  return o;
}
const S = load();
let saveTimer = 0;
let bkLock = false;
let saveWarned = 0, DEMO = null;
function flush() {
  clearTimeout(saveTimer);
  if (bkLock || DEMO) return;
  try { const c = Object.assign({}, S, { calc: Object.assign({}, S.calc, { err: undefined }) }); localStorage.setItem(STORE, JSON.stringify(c)); saveWarned = 0; } catch (e) { saveFail(); }
}
/* 앱 저장 공간이 꽉 차서 저장하지 못하면 조용히 넘어가지 않고 알려 줘요 (다시 실패하면 30초마다 다시) */
function saveFail() {
  if (Date.now() - saveWarned < 30e3) return;
  saveWarned = Date.now();
  setTimeout(() => toast('앱 저장 공간이 가득 차서 저장하지 못했어요. 백업해 둔 뒤 오래된 계산 기록을 지워 주세요'), 0);
}
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(flush, 250); }
function changed() { save(); render(); }

/* ───── 화면 요소 ───── */
const $ = (sel, root) => (root || document).querySelector(sel);
const el = {
  vCalc: $('#vCalc'), vFx: $('#vFx'), vPreset: $('#vPreset'), hist: $('#hist'), histIn: $('#histIn'),
  prevline: $('#prevline'), expr: $('#expr'), preview: $('#preview'), meta: $('#meta'),
  fxstatus: $('#fxstatus'), fxlist: $('#fxlist'), fxRefresh: $('#fxRefresh'), fxAdd: $('#fxAdd'), plist: $('#plist'), pQ: $('#pQ'), newPreset: $('#newPreset'),
  pad: $('#pad'), strip: $('#strip'), keys: $('#keys'), tabs: $('#tabs'), ver: $('#ver'),
  toast: $('#toast'), sheetWrap: $('#sheetWrap'), sheet: $('#sheet')
};
el.ver.innerHTML = '<span>' + esc(APP.label.split('.').slice(0, 2).join('.')) + '</span>'; // 화면엔 앞 두 자리만, 전체 번호는 정보 창에

/* ───── 환율 도우미 ───── */
const curDec = c => (hasOwn(CUR, c) ? CUR[c][2] : 2);
const money = (x, c) => fmtMoney(x, curDec(c));
/* 1 USD에 해당하는 그 통화 금액. 내 환율을 정한 통화는 원 기준으로 맞춰요 */
const rateOf = c => (hasOwn(S.my, c) ? S.rates.r.KRW * CUR[c][3] / S.my[c] : S.rates.r[c]);
function conv(x, a, b) {
  const p = rateOf(a), q = rateOf(b);
  if (x == null || !p || !q) return null;
  return a === b ? x : x / p * q;
}
function roundCur(x, c) {
  if (x == null || !isFinite(x)) return x;
  if (x !== 0 && Math.abs(x) < 1) return +x.toPrecision(4);
  const p = Math.pow(10, curDec(c));
  return Math.round(x * p) / p;
}

/* ───── 입력 ───── */
const editor = () => (S.tab === 'fx' ? S.fx : S.calc);
const edValue = ed => (ed.expr ? tryEval(ed.expr) : null);

function clearCur() { S.calc.cur = null; S.calc.sel = null; }
function press(k) {
  const ed = editor(), isCalc = ed === S.calc;
  const hadErr = isCalc && !!S.calc.err;
  if (isCalc) S.calc.err = '';
  if (hadErr && (/^\d$/.test(k) || k === '00' || k === '.')) { ed.expr = ''; ed.done = false; S.calc.prev = null; clearCur(); }
  const mid = isCalc && !ed.done && (ed.sel || ed.cur != null);
  if (k === '=') { if (isCalc) clearCur(); return equals(ed); }
  if (k === 'AC') { ed.expr = ''; ed.done = false; if (isCalc) { S.calc.prev = null; clearCur(); } return changed(); }
  if (mid) return pressMid(k);
  if (k === 'BS') { const dv = ed.done ? Math.abs(edValue(ed) || 0) : 0; ed.expr = dv && (dv >= 1e16 || dv < 1e-6) ? '' : ed.expr.slice(0, -1); ed.done = false; if (isCalc) S.calc.prev = null; return changed(); }
  const fresh = ed.done && (/^\d$/.test(k) || k === '00' || k === '.');
  const out = applyKey(fresh ? '' : ed.expr, k);
  if (out == null) return;
  if (out.length > 120) return toast('식이 너무 길어요');
  ed.expr = out; ed.done = false;
  if (isCalc) S.calc.prev = null;
  changed();
}

/* 식 중간(누른 숫자나 커서 자리)에서 입력 */
function pressMid(k) {
  const c = S.calc, s = c.expr;
  const a = c.sel ? c.sel[0] : c.cur, b = c.sel ? c.sel[1] : c.cur;
  let left = s.slice(0, a), right = s.slice(b);
  if (k === 'BS') {
    if (!c.sel) left = left.slice(0, -1);
  } else {
    /* 고른 숫자는 숫자 키로 바꾸고, 기호 키면 그 숫자 뒤에 넣는다 */
    if (c.sel && !(/^\d$/.test(k) || k === '00' || k === '.')) { left = s.slice(0, b); right = s.slice(b); }
    const wasOp = /[+\-*/(]$/.test(left), out = applyKey(left, k);
    if (out == null) return;
    left = out;
    /* 숫자 바로 뒤에 기호를 넣으면 원래 있던 기호와 겹치지 않게 바꿔 넣어요 (12−3 → 12+3) */
    if (left && !wasOp && '+-*/'.includes(k)) right = right.replace(/^[+\-*/]/, '');
  }
  const ne = left + right;
  if (ne.length > 120) return toast('식이 너무 길어요');
  c.expr = ne; c.sel = null; c.cur = left.length >= ne.length ? null : left.length;
  c.prev = null;
  changed();
}

function equals(ed) {
  const isCalc = ed === S.calc;
  if (ed.done || !ed.expr) return;
  let s = ed.expr.replace(/[+\-*/^(.]+$/, '');
  const open = (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length;
  if (open > 0) s += ')'.repeat(open);
  if (!s || s === '-') return;
  let r;
  try { r = calc(s); } catch (e) {
    if (isCalc) { S.calc.err = e.message || '계산할 수 없어요'; renderCalc(); } else toast(e.message || '계산할 수 없어요');
    return;
  }
  const plain = !/[+\-*/%^(]/.test(s.replace(/^-/, ''));
  if (!isCalc) r = roundCur(r, S.fx.active);
  if (!isCalc) setTimeout(fxRemember, 0);
  const xs = isCalc && Math.abs(r) >= 1e15 ? exactCalc(s) : null;
  if (isCalc && !plain) { S.calc.prev = { e: s }; pushHist(xs ? { e: s, r, xs } : { e: s, r }); learn(s); }
  ed.expr = xs || String(r); ed.done = true;
  changed();
}

/* 프리셋·자주 쓴 계산 결과를 화면에 넣고, 되돌리기 함수를 돌려준다 */
function commit(ed, r, meta) {
  const isCalc = ed === S.calc;
  const before = { expr: ed.expr, done: ed.done, prev: isCalc ? S.calc.prev : null };
  if (isCalc) clearCur();
  if (!isCalc) r = roundCur(r, S.fx.active);
  ed.expr = String(r); ed.done = true;
  let entry = null;
  if (isCalc) {
    S.calc.prev = meta.e ? { e: meta.e } : { l: meta.l, x: meta.x };
    entry = Object.assign({}, meta, { r });
    pushHist(entry);
  }
  changed();
  return function undo() {
    ed.expr = before.expr; ed.done = before.done;
    if (isCalc) {
      S.calc.prev = before.prev;
      const i = S.hist.lastIndexOf(entry);
      if (i >= 0) S.hist.splice(i, 1);
    }
    changed();
  };
}

function pushHist(h) {
  h.t = Date.now();
  S.hist.push(h);
  if (S.hist.length > HIST_MAX) S.hist.splice(0, S.hist.length - HIST_MAX);
}

/* 같은 꼬리 계산(예: ×1.1+3000)을 세다가 3번이면 칩으로 올린다 */
const LEARN_RE = /^(\d+(?:\.\d+)?)([+\-*/].*)$/;
function learn(s) {
  const m = LEARN_RE.exec(s);
  if (!m || m[2].length > 40) return;
  const tail = m[2];
  try { compile('□' + tail); } catch (e) { return; }
  const L = S.learned;
  const it = hasOwn(L, tail) ? L[tail] : (L[tail] = { n: 0, t: 0 });
  it.n++; it.t = Date.now();
  const keys = Object.keys(L);
  if (keys.length > 40) {
    keys.sort((a, b) => (L[a].n - L[b].n) || (L[a].t - L[b].t));
    keys.slice(0, keys.length - 40).forEach(k => { delete L[k]; });
  }
  if (it.n === 3 && !it.hide) setTimeout(() => toast(`자주 하는 계산(${prettyExpr(tail)})을 칩으로 올렸어요`), 50);
}

/* ───── 프리셋 ───── */
const varLabel = v => (v === '□' ? '값' : v === '주유후' ? '주유 후' : v === '주유전' ? '주유 전' : v);
function presetInfo(p) {
  try {
    let vars = compile(p.f).vars.slice();
    if (Array.isArray(p.order)) vars = p.order.filter(v => vars.includes(v)).concat(vars.filter(v => !p.order.includes(v)));
    return { vars, primary: vars[0], secondary: vars.slice(1) };
  } catch (e) { return { err: e.message, vars: [], secondary: [] }; }
}
function chipLabel(p, vals) {
  vals = vals || p.vals || {};
  if (p.chip) return p.chip.replace(/\{([^}]+)\}/g, (m, v) => (typeof vals[v] === 'number' ? fmt(vals[v]) : '?'));
  return p.name;
}
/* 원 단위 프리셋은 결과를 반올림 (dp = 소수 자릿수) */
/* 주유 계산식의 단위와 연비 맞춤은 기본 식 그대로일 때만 */
const askUnit = p => { const b = BUILTIN_ASK[p.id] && BUILTIN.find(q => q.id === p.id); return b && b.f === p.f ? BUILTIN_ASK[p.id] : ''; };
const presetRound = (p, r) => (typeof p.dp === 'number' && isFinite(r) ? Math.round(r * Math.pow(10, p.dp)) / Math.pow(10, p.dp) : r);
/* 기록에 남길 이름: 직접 만든 프리셋은 미리 채운 값도 같이 (예: 택배비 포함 · 배송비 3,000) */
function recLabel(p, vals) {
  if (p.chip) return chipLabel(p, vals);
  const sec = presetInfo(p).secondary.filter(v => typeof vals[v] === 'number');
  return sec.length ? p.name + ' · ' + sec.map(v => varLabel(v) + ' ' + fmt(vals[v])).join(', ') : p.name;
}

function chipTap(btn) {
  if (btn.dataset.more) return setTab('preset');
  const ed = editor(), x = edValue(ed);
  if (btn.dataset.auto != null) {
    const tail = btn.dataset.auto;
    if (x == null) return toast('먼저 숫자를 넣어 주세요');
    let r;
    try { r = calc('□' + tail, { '□': x }); } catch (e) { return toast(e.message); }
    const L = S.learned[tail];
    if (L) { L.n++; L.t = Date.now(); }
    const undo = commit(ed, r, { e: String(x) + tail });
    return toast('자주 쓴 계산을 넣었어요', ['되돌리기', undo]);
  }
  const p = S.presets.find(q => q.id === btn.dataset.pid);
  if (!p) return;
  const info = presetInfo(p);
  if (info.err) return sheetPresetEdit(p);
  if (askUnit(p)) return sheetPresetCalc(p, x);
  const vals = Object.assign({}, p.vals);
  /* 나머지 값이 다 채워져 있으면 창 없이 바로 계산 (값은 알림의 '값 바꾸기'로 고침) */
  if (info.secondary.some(v => typeof vals[v] !== 'number')) return sheetPresetCalc(p, x);
  if (info.vars.length && x == null) return toast('먼저 숫자를 넣어 주세요');
  if (info.primary) vals[info.primary] = x;
  let r;
  try { r = presetRound(p, calc(p.f, vals)); } catch (e) { return sheetPresetCalc(p, x); }
  const label = chipLabel(p, vals);
  const undo = commit(ed, r, { l: recLabel(p, vals), x: info.primary ? x : null });
  const where = ed === S.fx ? ` · ${S.fx.active} 금액으로 계산했어요` : '';
  if (info.secondary.length) toast(label + ' 적용' + where, ['값 바꾸기', () => { undo(); sheetPresetCalc(p, x); }]);
  else toast(label + ' 적용' + where, ['되돌리기', undo]);
}

function keepLearned(k) {
  if (!presetRoom()) return;
  S.presets.push({ id: 'u' + Date.now().toString(36), name: prettyExpr(k), f: prettyFormula('□' + k), vals: {}, pin: true });
  if (S.learned[k]) S.learned[k].hide = true;
  changed();
  toast('계산식으로 저장했어요 · 계산기 칩에 나와요');
}

function lastLearnable() {
  for (let i = S.hist.length - 1; i >= 0; i--) {
    const h = S.hist[i];
    const m = h.e && LEARN_RE.exec(h.e);
    if (m) { try { compile('□' + m[2]); return { e: h.e, tail: m[2] }; } catch (e) { /* 다음 기록 */ } }
  }
  return null;
}

/* ───── 찾기: 띄어 쓴 단어가 모두 들어 있으면 보여 줘요 (대소문자·쉼표·띄어쓰기 무시) ───── */
const qNorm = t => String(t || '').toLowerCase().replace(/[,\s]+/g, '').replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
function qMatch(q, text) {
  const words = String(q || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const t = qNorm(text);
  return words.every(w => t.includes(qNorm(w)));
}
const histText = h => (h.e ? prettyExpr(h.e) + ' ' + h.e : (h.x != null ? fmt(h.x) + ' ' : '') + (h.l || '')) + ' ' + (h.xs || fmt(h.r)) + ' ' + h.r;

/* ───── 화면 그리기 ───── */
function setTab(t) {
  if (S.tab === t) return;
  if (S.tab === 'fx') fxRemember();
  S.tab = t;
  changed();
  if (t === 'fx') { autoRefresh(); tzCurrency(); }
}

function render() {
  const t = S.tab;
  el.tabs.querySelectorAll('[data-tab]').forEach(b => {
    if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  el.vCalc.hidden = t !== 'calc';
  el.vFx.hidden = t !== 'fx';
  el.vPreset.hidden = t !== 'preset';
  el.pad.hidden = t === 'preset';
  if (t === 'calc') renderCalc(); else if (t === 'fx') renderFX(); else renderPresets();
  if (t !== 'preset') renderStrip();
  fit();
}
/* 화면이 낮아 결과나 입력 줄이 안 보이면 칩 줄을 접고, 그래도 모자라면 숫자판을 줄여요 */
let fitSig = '', fitN = 0;
function fit() {
  const app = $('#app'), t = S.tab, sig = [t, innerWidth, innerHeight, VIEW.size, app.childElementCount, $('#demoBar').hidden].join();
  app.classList.toggle('nopad', t === 'preset');
  if (sig !== fitSig) { fitSig = sig; fitN = 0; app.classList.remove('low1', 'low2'); }
  if (t === 'preset') return;
  const short = () => {
    if (t === 'calc') return el.vCalc.scrollHeight > el.vCalc.clientHeight + 1;
    const row = $('.fxrow', el.fxlist); return !!row && el.fxlist.clientHeight < row.offsetHeight + 4;
  };
  while (fitN < 2 && short()) app.classList.add('low' + (++fitN));
  if (t === 'fx') fxShowActive();
}

/* 입력 중인 식: 숫자마다 눌러서 고를 수 있게 칸을 나누고, 커서를 그린다 */
const CARET = '<i class="caret" aria-hidden="true"></i>';
function exprHTML(s, cur, sel) {
  const re = /(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)|([+\-*/^])|([\s\S])/g;
  let out = '', m, placed = cur == null;
  while ((m = re.exec(s))) {
    const a = m.index, b = a + m[0].length;
    if (!placed && cur <= a) { out += CARET; placed = true; }
    if (m[1]) out += `<span class="tn${sel && sel[0] === a ? ' sel' : ''}" data-a="${a}" data-b="${b}">${groupNum(m[1])}</span>`;
    else if (m[2]) out += `<span class="op" data-a="${a}" data-b="${b}">${SYM[m[2]]}</span>`;
    else out += `<span data-a="${a}" data-b="${b}">${esc(m[3])}</span>`;
    if (!placed && cur < b) { out += CARET; placed = true; }
  }
  return out;
}

function sizeClass(n) { return n <= 9 ? 50 : n <= 12 ? 44 : n <= 15 ? 38 : n <= 19 ? 32 : n <= 25 ? 27 : 23; }

function renderCalc() {
  renderHist();
  const c = S.calc;
  let val = null;
  if (c.done) {
    val = c.expr ? tryEval(c.expr) : null;
    const canFix = !!(c.prev && c.prev.e);
    el.prevline.innerHTML = c.prev ? (c.prev.e ? prettyExpr(c.prev.e, true) : esc((c.prev.x != null ? fmt(c.prev.x) + ' → ' : '') + c.prev.l)) + ' =' + (canFix ? '<span class="fix">고치기</span>' : '') : '';
    el.prevline.classList.toggle('can', canFix);
    /* 큰 수를 정확히 계산한 결과(글자)는 그대로 쉼표만 넣어 보여 준다 */
    const exact = val != null && Math.abs(val) >= 1e15 && /^-?\d+(\.\d+)?$/.test(c.expr) && c.expr.replace(/^-|\./g, '').length > 15;
    const txt = val == null ? '0' : exact ? (c.expr[0] === '-' ? '−' + groupNum(c.expr.slice(1)) : groupNum(c.expr)) : fmt(c.prev && c.prev.l ? short2(val) : val);
    el.expr.textContent = txt;
    el.expr.classList.add('done');
    el.expr.style.setProperty('--fs', sizeClass(txt.length) + 'px');
    el.preview.textContent = '';
    el.preview.className = 'preview';
  } else {
    el.prevline.textContent = '';
    el.prevline.classList.remove('can');
    el.expr.classList.remove('done');
    const shown = c.expr ? prettyExpr(c.expr) : '0';
    el.expr.innerHTML = c.expr ? exprHTML(c.expr, c.cur, c.sel) : '<span class="ph">0</span>';
    el.expr.style.setProperty('--fs', sizeClass(shown.length) + 'px');
    if (c.err) {
      el.preview.textContent = c.err;
      el.preview.className = 'preview err';
    } else {
      val = c.expr ? tryEval(c.expr) : null;
      const hasOp = /[+\-*/%^(]/.test(c.expr.replace(/^-/, ''));
      el.preview.textContent = hasOp && val != null ? '= ' + fmt(val) : '';
      el.preview.className = 'preview';
    }
  }
  renderMeta(val);
}

let histSig = '';
function renderHist() {
  const H = S.hist.slice(-40);
  const sig = S.hist.length + ':' + (H.length ? H[H.length - 1].t : 0);
  if (sig === histSig) return;
  histSig = sig;
  if (!H.length) {
    el.histIn.innerHTML = '<div class="tips"><b>이렇게 쓰면 편해요</b><span>아래 칩을 누르면 부가세·할인·N빵이 바로 계산돼요</span><span>식 속 숫자를 누르면 그 숫자만 고칠 수 있어요</span><span>같은 계산을 3번 하거나 기록을 길게 누르면 계산식으로 저장돼요</span><span>결과 숫자를 누르면 복사되고, ⌫를 길게 누르면 모두 지워져요</span><button class="tryex" type="button" data-act="demo">예시로 둘러보기</button></div>';
    const toEnd = () => { if (!S.hist.length) el.hist.scrollTop = el.hist.scrollHeight; }; /* 작은 화면에서도 '예시로 둘러보기' 버튼이 보이게 (화면 배치가 끝난 뒤) */
    toEnd(); requestAnimationFrame(() => requestAnimationFrame(toEnd)); setTimeout(toEnd, 400);
    return;
  }
  const off = S.hist.length - H.length;
  el.histIn.innerHTML = '<div class="hbar">' + (DEMO ? '' : '<button class="hclear" type="button" data-act="hclear">기록 지우기</button>') + `<button class="hclear" type="button" data-act="hfind">🔎 기록 찾기${S.hist.length > H.length ? ` (전체 ${S.hist.length}개)` : ''}</button></div>` + H.map((h, i) =>
    `<button class="hrow" type="button" data-hi="${off + i}"><span>${h.e ? prettyExpr(h.e, true) : esc((h.x != null ? fmt(h.x) + ' → ' : '') + h.l)}</span><b>= ${esc(h.xs ? (h.xs[0] === '-' ? '−' + groupNum(h.xs.slice(1)) : groupNum(h.xs)) : fmt(h.l ? short2(h.r) : h.r))}</b></button>`).join('');
  el.hist.scrollTop = el.hist.scrollHeight;
}

function renderMeta(val) {
  const cx = S.cx;
  if (val == null || val === 0 || !isFinite(val)) { el.meta.innerHTML = ''; return; }
  let h = '';
  if (cx.from === 'KRW') { const k = korUnits(val); if (k) h += `<span class="kor">${k}원</span>`; }
  if (cx.on && cx.from !== cx.to) {
    const cv = conv(val, cx.from, cx.to);
    if (cv != null) {
      const txt = cx.to === 'KRW' ? (korUnits(cv) || money(cv, 'KRW')) + '원' : money(cv, cx.to) + ' ' + cx.to;
      h += `<button class="cxbtn" type="button" data-act="cx" aria-label="환율 표시 바꾸기"><small>${[cx.from, cx.to].some(c => hasOwn(S.my, c)) ? '내 환율 · ' : ''}${cx.from}→</small>≈ ${esc(txt)}</button><button class="cxswap" type="button" data-act="cxswap" aria-label="통화 방향 바꾸기">${ICON.swap}</button>`;
    }
  } else {
    h += '<button class="cxbtn off" type="button" data-act="cx">환율 보기</button>';
  }
  el.meta.innerHTML = h;
}

let stripSig = '';
function renderStrip() {
  const L = S.learned;
  const autos = Object.keys(L).filter(k => L[k].n >= 3 && !L[k].hide).sort((a, b) => (L[b].n - L[a].n) || (L[b].t - L[a].t)).slice(0, 3);
  const pins = S.presets.filter(p => p.pin);
  const parts = autos.map(k => `<button class="chip auto" type="button" data-auto="${esc(k)}"><i class="coin" aria-hidden="true"></i>${esc(prettyExpr(k))}</button>`)
    .concat(pins.map(p => `<button class="chip" type="button" data-pid="${esc(p.id)}">${esc(chipLabel(p))}</button>`));
  parts.push(`<button class="chip more" type="button" data-more="1">${parts.length ? '계산식 더 보기' : '계산식 넣기'}</button>`);
  const html = parts.join('');
  if (html !== stripSig) { stripSig = html; el.strip.innerHTML = html; }
  stripMore();
}
/* 칩이 화면 밖까지 있으면 오른쪽에 › 표시 */
function stripMore() {
  const st = el.strip, m = $('#smore');
  if (m) m.hidden = !(st.scrollWidth - st.clientWidth - st.scrollLeft > 6);
}

let fxBusy = false;
function renderFxStatus() {
  const d = new Date(S.rates.at), p2 = n => String(n).padStart(2, '0');
  const when = `${d.getMonth() + 1}월 ${d.getDate()}일 ${p2(d.getHours())}:${p2(d.getMinutes())} 기준`;
  const fresh = S.rates.got && Date.now() - S.rates.got < 864e5;
  const days = Math.floor((Date.now() - S.rates.at) / 864e5), old = !fxBusy && !fresh && days >= 3;
  el.fxstatus.classList.toggle('old', old);
  el.fxstatus.innerHTML = `<i class="dot${fresh ? ' live' : ''}" aria-hidden="true"></i>${fxBusy ? '최신 환율 받는 중…' : old ? `환율이 ${days}일 전 값이에요 · 새로 받기를 눌러 주세요` : when + (fresh ? ' · 자동 업데이트' : APP.preview ? ' · 미리보기용 저장 환율' : ' · 저장된 환율')}`;
  el.fxRefresh.classList.toggle('spin', fxBusy);
}


/* ───── 여행 예산: 총예산을 정해 두면 쓸 때마다 빼서 남은 돈과 하루에 쓸 수 있는 돈을 보여 줘요 ───── */
const bgToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function bgSpent() {
  const b = S.budget;
  return b.spent.reduce((n, x) => n + (spentIn(x, b.cur) || 0), 0);
}
const spentIn = (x, cur) => (x.b ? conv(x.b, x.bc, cur) : conv(x.a, x.c, cur));
const curTxt = (v, c) => money(v, c) + (c === 'KRW' ? '원' : ' ' + c);
function bgDaysLeft() {
  const b = S.budget;
  if (!b.until) return 0;
  const end = new Date(b.until + 'T23:59:59'), now = new Date();
  if (isNaN(end)) return 0;
  return end < now ? -1 : Math.max(1, Math.ceil((end - now) / 864e5));
}
function bgHTML() {
  const b = S.budget, unit = b.cur === 'KRW' ? '원' : ' ' + b.cur;
  if (!b.on) {
    return `<div class="bg"><p class="sect" style="margin:6px 0 2px">여행 예산</p>` +
      `<p class="hint" style="margin:0 0 8px">예산을 정해 두면 쓸 때마다 빼서 남은 돈을 보여 드려요</p>` +
      `<button class="addcur" type="button" data-act="bgOn">${ICON.plus}예산 정하기</button></div>`;
  }
  const used = bgSpent(), left = b.total - used, days = bgDaysLeft();
  const perDay = days > 0 && left > 0 ? left / days : 0;
  const over = left < 0;
  return `<div class="bg${over ? ' over' : ''}"><p class="sect" style="margin:6px 0 2px">여행 예산` +
    `<button class="hclear" type="button" data-act="bgEdit">고치기</button></p>` +
    `<p class="bgleft">${over ? '예산보다 ' : '남은 돈 '}<b>${esc(money(Math.abs(left), b.cur))}${esc(unit)}</b>${over ? ' 더 썼어요' : ''}</p>` +
    `<p class="hint" style="margin:2px 0 8px">예산 ${esc(money(b.total, b.cur))}${esc(unit)} · 쓴 돈 ${esc(money(used, b.cur))}${esc(unit)}` +
    (days < 0 ? ' · 여행이 끝났어요' : days ? ` · ${days}일 남음${perDay ? ` · 하루 ${esc(money(perDay, b.cur))}${esc(unit)}` : ''}` : '') + `</p>` +
    `<div class="row"><button class="btn sec" type="button" data-act="bgAdd">지금 금액 빼기</button>` +
    (b.spent.length ? `<button class="btn sec" type="button" data-act="bgList">지출 ${b.spent.length}개 보기</button>` : '') + `</div></div>`;
}
/* 지출 목록: 날짜마다 모아 보고, 하나씩 지우거나 메모를 남겨요 */
function sheetSpent() {
  const b = S.budget;
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>지출 목록</h2><p class="hint" id="spSum"></p></div>${CLOSE}</div><div id="spBox" data-nosave></div>`, sh => {
    const box = $('#spBox', sh);
    const dayKey = t => { const d = new Date(t); return t ? `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}` : ''; };
    const draw = () => {
      const top = el.sheet.scrollTop, sums = {};
      b.spent.forEach(x => { const k = dayKey(x.t); sums[k] = (sums[k] || 0) + (spentIn(x, b.cur) || 0); });
      $('#spSum', sh).textContent = b.spent.length ? `모두 ${curTxt(bgSpent(), b.cur)} 썼어요` : '';
      let last = null;
      box.innerHTML = b.spent.length ? b.spent.map((x, i) => {
        const d = new Date(x.t), k = dayKey(x.t);
        const head = k !== last ? `<p class="sect">${x.t ? `${d.getMonth() + 1}월 ${d.getDate()}일${k === dayKey(Date.now()) ? ' · 오늘' : ''}` : '날짜 없음'}<small>${esc(curTxt(sums[k], b.cur))}</small></p>` : '';
        last = k;
        return `${head}<div class="sprow"><div class="spamt"><b>${esc(curTxt(x.a, x.c))}</b>${x.c !== b.cur ? `<small>≈ ${esc(curTxt(spentIn(x, b.cur) || 0, b.cur))}</small>` : ''}</div>` +
          `<input class="inp txt" type="text" maxlength="${MEMO_MAX}" autocomplete="off" enterkeyhint="done" placeholder="메모" value="${esc(x.m || '')}" data-sm="${i}" aria-label="${esc(curTxt(x.a, x.c))} 메모">` +
          `<button class="iconbtn" type="button" data-sx="${i}" aria-label="${esc(curTxt(x.a, x.c))} 지우기">${ICON.x}</button></div>`;
      }).join('') : '<p class="empty">아직 지출이 없어요. 환율 화면에서 금액을 넣고 ‘지금 금액 빼기’를 누르면 여기에 쌓여요.</p>';
      el.sheet.scrollTop = top;
    };
    const memo = t => { const x = b.spent[+t.dataset.sm]; if (!x) return; const m = t.value.trim().slice(0, MEMO_MAX); if (m) x.m = m; else delete x.m; save(); };
    box.addEventListener('input', e => { if (e.target.dataset.sm != null) memo(e.target); });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.sm != null) e.target.blur(); });
    box.addEventListener('click', e => {
      const t = e.target.closest('[data-sx]'); if (!t) return;
      const i = +t.dataset.sx, gone = b.spent[i]; if (!gone) return;
      b.spent.splice(i, 1); changed(); draw();
      toast('지출을 지웠어요', ['되돌리기', () => { b.spent.splice(Math.min(i, b.spent.length), 0, gone); changed(); if (box.isConnected) draw(); }]);
    });
    draw();
  });
}
/* 내 환율: 실제로 바꾼 환율로 계산해요. 비우면 기준 환율 */
function sheetMyRate() {
  const list = S.fx.list.concat(Object.keys(S.my).filter(c => !S.fx.list.includes(c))).filter(c => c !== 'KRW');
  const baseOf = c => S.rates.r.KRW * CUR[c][3] / S.rates.r[c];
  openSheet(`<div class="grab"></div>
    <div class="shead"><h2>내 환율</h2>${CLOSE}</div>
    <p class="hint">은행이나 환전소에서 실제로 바꾼 환율을 넣으면 그 값으로 계산해요. 비워 두면 기준 환율을 써요.</p>
    ${list.length ? list.map(c => `<div class="field"><label for="my${c}">${CUR[c][1]} ${CUR[c][3]} ${c}<small>${esc(CUR[c][0])}</small></label><div class="won"><input class="inp" id="my${c}" data-my="${c}" inputmode="decimal" maxlength="12" autocomplete="off" placeholder="${esc(fmtMoney(baseOf(c), 2))}" value="${hasOwn(S.my, c) ? esc(String(S.my[c])) : ''}"><span>원</span></div></div>`).join('')
      + '<p class="hint" id="myErr" role="status"></p><div class="btns"><button class="btn pri" type="button" data-save data-act="mySave">저장</button></div>'
      : '<p class="empty">원 말고 다른 통화를 먼저 추가해 주세요.</p>'}`, sh => {
    const sv = $('[data-act="mySave"]', sh); if (!sv) return;
    let warned = '';
    sv.addEventListener('click', () => {
      const my = {}, err = $('#myErr', sh); let far = '';
      for (const i of sh.querySelectorAll('[data-my]')) {
        const c = i.dataset.my, raw = i.value.replace(/[,\s원]/g, ''); if (!raw) continue;
        const v = +raw;
        if (!isFinite(v) || v <= 0) { err.className = 'hint err'; err.textContent = `${CUR[c][0]} 환율을 숫자로 넣어 주세요`; i.focus(); return; }
        const k = v / baseOf(c); if ((k > 1.5 || k < 1 / 1.5) && v !== S.my[c]) far = far || c;
        my[c] = v;
      }
      const sig = JSON.stringify(my);
      if (far && warned !== sig) { warned = sig; err.className = 'hint err'; err.textContent = `기준 환율(${CUR[far][3]} ${far} = ${fmtMoney(baseOf(far), 2)}원)과 많이 달라요. 맞으면 저장을 한 번 더 눌러 주세요`; return; }
      S.my = my; S.fx.src = null; changed(); closeSheet();
      toast(Object.keys(my).length ? '내 환율로 계산해요' : '기준 환율로 계산해요');
    });
  });
}
/* 순서 바꾸기: 통화(cur)와 계산기 칩(pin) */
function sheetOrder(kind) {
  const cur = kind === 'cur';
  const get = () => (cur ? S.fx.list.slice() : S.presets.filter(p => p.pin));
  const put = L => { if (cur) S.fx.list = L; else { let i = 0; S.presets = S.presets.map(p => (p.pin ? L[i++] : p)); } changed(); };
  const name = x => (cur ? `${CUR[x][1]} ${x} <small>${esc(CUR[x][0])}</small>` : esc(chipLabel(x)));
  const plain = x => (cur ? CUR[x][0] : chipLabel(x));
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>${cur ? '통화 순서' : '계산기 칩 순서'}</h2><p class="hint">바꾸면 바로 저장돼요</p></div>${CLOSE}</div><div id="odBox"></div>`, sh => {
    const box = $('#odBox', sh);
    const draw = () => {
      const L = get(), top = el.sheet.scrollTop, b = (i, d, ic, t, off) => `<button class="iconbtn" type="button" data-od="${i}" data-dir="${d}" aria-label="${esc(plain(L[i]))} ${t}"${off ? ' disabled' : ''}>${ICON[ic]}</button>`;
      box.innerHTML = L.length ? L.map((x, i) => `<div class="odrow"><span>${name(x)}</span>${b(i, 'top', 'top', '맨 위로', !i)}${b(i, 'up', 'up', '위로', !i)}${b(i, 'down', 'down', '아래로', i === L.length - 1)}</div>`).join('') : '<p class="empty">계산식 옆의 ★을 켜면 칩에 나오고, 여기서 순서를 바꿀 수 있어요.</p>';
      el.sheet.scrollTop = top;
    };
    box.addEventListener('click', e => {
      const t = e.target.closest('[data-od]'); if (!t || t.disabled) return;
      const L = get(), i = +t.dataset.od, d = t.dataset.dir, j = d === 'top' ? 0 : d === 'up' ? i - 1 : i + 1;
      if (j < 0 || j >= L.length) return;
      L.splice(j, 0, L.splice(i, 1)[0]); put(L); draw();
      const n = box.querySelector(`[data-od="${j}"][data-dir="${d}"]:not(:disabled)`) || box.querySelector(`[data-od="${j}"]:not(:disabled)`);
      if (n) n.focus({ preventScroll: true });
    });
    draw();
  });
}
/* 예산 정하기·고치기 창 */
function sheetBudget() {
  const b = S.budget;
  openSheet(`<div class="grab"></div>
    <div class="shead"><h2>여행 예산</h2>${CLOSE}</div>
    <p class="hint">총예산과 여행 마지막 날을 넣으면, 쓸 때마다 빼서 남은 돈과 하루에 쓸 수 있는 돈을 보여 드려요.</p>
    <label class="bgf"><span>총예산</span><input class="inp txt" id="bgTotal" type="text" inputmode="decimal" maxlength="15" value="${b.total ? esc(String(b.total)) : ''}" placeholder="예: 1500" aria-label="총예산"></label>
    <label class="bgf"><span>통화</span><select class="inp txt" id="bgCur" aria-label="예산 통화">${(b.on && !S.fx.list.includes(b.cur) ? [b.cur].concat(S.fx.list) : S.fx.list).map(c => `<option value="${c}"${c === b.cur ? ' selected' : ''}>${esc(CUR[c][0])} (${c === 'KRW' ? '원' : c})</option>`).join('')}</select></label>
    <label class="bgf"><span>마지막 날</span><input class="inp txt" id="bgUntil" type="date" value="${esc(b.until)}" min="${bgToday()}" aria-label="여행 마지막 날"></label>
    <p class="hint" id="bgErr" role="status"></p>
    <div class="row"><button class="btn pri" type="button" data-save data-act="bgSave">저장</button>${b.on ? `<button class="btn sec" type="button" data-act="bgOff">예산 그만 쓰기</button>` : ''}</div>`, sh => {
    const sv = $('[data-act="bgSave"]', sh); if (sv) sv.addEventListener('click', bgSave);
    const off = $('[data-act="bgOff"]', sh);
    if (off) off.addEventListener('click', () => {
      const keep = { ...S.budget, spent: S.budget.spent.slice() };
      S.budget = { on: false, total: 0, cur: keep.cur, until: '', spent: [] };
      changed(); closeSheet();
      toast('여행 예산을 그만 썼어요', ['되돌리기', () => { S.budget = keep; changed(); }]);
    });
  });
}
function bgSave() {
  const t = +String(($('#bgTotal') || {}).value || '').replace(/[,\s]/g, '');
  const cur = (($('#bgCur') || {}).value) || 'KRW';
  const until = (($('#bgUntil') || {}).value) || '';
  const err = $('#bgErr');
  if (!isFinite(t) || t <= 0) { if (err) err.textContent = '총예산을 숫자로 넣어 주세요'; return; }
  if (t > 1e12) { if (err) err.textContent = '총예산이 너무 커요'; return; }
  if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) { if (err) err.textContent = '마지막 날을 다시 골라 주세요'; return; }
  const b = S.budget;
  b.on = true; b.total = t; b.cur = hasOwn(CUR, cur) ? cur : 'KRW'; b.until = until;
  changed(); closeSheet();
  toast('여행 예산을 정했어요');
}
/* 환율 탭에 넣은 금액을 지출로 빼기 */
function bgAddCurrent() {
  const fx = S.fx, v = edValue(fx);
  if (v == null || !isFinite(v) || v <= 0) return toast('먼저 금액을 넣어 주세요');
  const b = S.budget;
  const it = { a: v, c: fx.active, t: Date.now() }, cv = conv(v, fx.active, b.cur);
  if (cv > 0) { it.b = cv; it.bc = b.cur; }
  b.spent.unshift(it);
  /* 너무 많으면 가장 오래된 두 개를 하나로 합쳐요 (쓴 돈 합계는 그대로) */
  while (b.spent.length > BG_MAX) { const o = b.spent.pop(), n = b.spent[b.spent.length - 1]; b.spent[b.spent.length - 1] = { a: n.a + conv(o.a, o.c, n.c), c: n.c, t: n.t, m: '예전 지출 합계', b: spentIn(n, b.cur) + spentIn(o, b.cur), bc: b.cur }; }
  changed();
  toast(`${money(v, fx.active)}${fx.active === 'KRW' ? '원' : ' ' + fx.active}을 뺐어요`, ['되돌리기', () => { const i = b.spent.indexOf(it); if (i >= 0) b.spent.splice(i, 1); changed(); }]);
}

/* 환율 탭도 계산기처럼 결과를 복사: "100 USD = 133,804원 = 15,788 JPY …" */
/* 통화를 옮겨 눌러도 처음 넣은 금액을 기준으로 계산해요 (10,000원이 9,996원이 되지 않게) */
function fxBase() {
  const fx = S.fx, k = fx.src;
  if (k && k.to === fx.active && k.out === fx.expr && fx.done) return { v: k.v, c: k.c };
  return { v: edValue(fx), c: fx.active };
}
function fxText() {
  const fx = S.fx, v = edValue(fx), k = fxBase();
  if (v == null || !isFinite(v) || v === 0) return null;
  return fx.list.map(c => money(c === fx.active ? v : conv(k.v, k.c, c), c) + ' ' + (c === 'KRW' ? '원' : c)).join(' = ').replace(/ 원/g, '원');
}
function renderFX() {
  renderFxStatus();
  const fx = S.fx;
  if (!fx.list.includes(fx.active)) fx.active = fx.list[0];
  const k = fxBase(), base = k.v == null ? 0 : k.v;
  const sc = el.fxlist.scrollTop;
  const credit = S.rates.src === 'fa'
    ? '환율 정보 출처: <a href="https://github.com/fawazahmed0/exchange-api" target="_blank" rel="noopener"><small>Exchange API</small></a>'
    : '환율 정보 출처: <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener"><small>Rates By Exchange Rate API</small></a>';
  el.fxlist.innerHTML = fx.list.map(c => {
    const info = CUR[c], on = c === fx.active;
    let amt, len;
    if (on) {
      amt = (fx.expr ? prettyExpr(fx.expr, true) : '<span class="ph">0</span>') + '<i class="caret" aria-hidden="true"></i>';
      len = fx.expr ? prettyExpr(fx.expr).length + 2 : 1;
    } else {
      const t = money(conv(base, k.c, c), c);
      amt = esc(t); len = t.length;
    }
    const sz = len > 17 ? ' s' : len > 12 ? ' m' : '';
    const rate = c === 'KRW' ? '' : `<span class="rate${hasOwn(S.my, c) ? ' my' : ''}">${hasOwn(S.my, c) ? '내 환율 ' : ''}${info[3]} ${c} = ${money(conv(info[3], c, 'KRW'), 'KRW')}원</span>`;
    return `<li class="fxrow${on ? ' on' : ''}" data-code="${c}" role="button" tabindex="0" aria-label="${esc(info[0] + ' ' + (on ? (fx.expr ? prettyExpr(fx.expr) : '0') + ' 입력 중' : money(conv(base, k.c, c), c)))}"><span class="flag" aria-hidden="true">${info[1]}</span><span class="cinfo"><span class="code">${c}</span><span class="cname">${info[0]}</span></span><span class="cval"><span class="amt${sz}">${amt}</span>${rate}</span></li>`;
  }).join('') + `<li class="fxfoot">${bgHTML()}${S.fxHist.length ? `<p class="sect" style="margin:6px 0 2px">최근 환산<button class="hclear" type="button" data-act="fhclear">지우기</button></p><p class="hint" style="margin:0 0 4px">누르면 그 금액으로 다시 계산해요</p><div class="fxrecent">${S.fxHist.map((h, i) => `<button class="chip" type="button" data-fh="${i}">${CUR[h.c][1]} ${esc(money(h.a, h.c))} ${h.c === 'KRW' ? '원' : h.c}</button>`).join('')}</div>` : ''}<div class="addrow"><button class="addcur" type="button" data-act="cur">${ICON.plus}통화 추가·빼기</button><button class="addcur" type="button" data-act="curOrder">${ICON.up}순서 바꾸기</button><button class="addcur" type="button" data-act="myRate">${ICON.edit}내 환율 넣기</button></div><p class="credit">${credit} · 하루 한 번 바뀌는 기준 환율이라, 은행에서 실제로 바꿀 땐 수수료만큼 차이가 나요.</p></li>`;
  el.fxlist.scrollTop = sc;
}
/* 고른 통화 줄이 가려져 있으면 보이게 */
function fxShowActive() {
  const row = $('.fxrow.on', el.fxlist); if (!row) return;
  const L = el.fxlist, top = row.offsetTop - L.offsetTop;
  if (top < L.scrollTop || top + row.offsetHeight > L.scrollTop + L.clientHeight) L.scrollTop = Math.max(0, top + Math.min(0, row.offsetHeight - L.clientHeight));
}

/* 환율 탭에서 계산한 금액을 '최근 환산'에 남겨요 (같은 금액은 맨 앞으로, 12개까지) */
function fxRemember() {
  if (DEMO) return;
  const fx = S.fx, v = edValue(fx);
  if (v == null || !isFinite(v) || v === 0) return;
  const a = roundCur(v, fx.active), L = S.fxHist;
  const i = L.findIndex(h => h.c === fx.active && h.a === a);
  if (i === 0) return;
  if (i > 0) L.splice(i, 1);
  L.unshift({ a, c: fx.active, t: Date.now() });
  if (L.length > 12) L.length = 12;
  save();
  if (S.tab === 'fx') renderFX();
}
function fxSelect(code, force) {
  const fx = S.fx;
  if (code === fx.active && !force) return;
  const k = fxBase();
  const nv = k.v == null ? null : conv(k.v, k.c, code);
  fx.active = code;
  fx.expr = nv == null ? '' : code === k.c ? String(k.v) : String(roundCur(nv, code));
  fx.done = true;
  fx.src = nv == null || code === k.c ? null : { v: k.v, c: k.c, to: code, out: fx.expr };
  changed();
}

function renderPresets() {
  const L = S.learned;
  const autos = Object.keys(L).filter(k => L[k].n >= 2 && !L[k].hide).sort((a, b) => L[b].n - L[a].n).slice(0, 8);
  const sc = el.plist.scrollTop;
  const q = el.pQ ? el.pQ.value : '';
  const autosQ = autos.filter(k => qMatch(q, prettyExpr(k) + ' ' + k));
  let h = q && !autosQ.length ? '' : '<p class="sect">알아서 찾은 계산<small>같은 계산을 3번 하면 올라와요</small></p>';
  h += autosQ.length ? autosQ.map(k => `<div class="prow lrow"><div class="pmain"><span class="pname"><i class="coin" aria-hidden="true"></i>${esc(prettyExpr(k))}</span><span class="pnote">${L[k].n}번 계산했어요 · ${L[k].n >= 3 ? '계산기 칩에 나와요' : '한 번 더 하면 칩에 나와요'}</span></div><div class="pact"><button class="btn sec sm" type="button" data-act="keep" data-k="${esc(k)}">저장</button><button class="iconbtn" type="button" data-act="hide" data-k="${esc(k)}" aria-label="숨기기">${ICON.x}</button></div></div>`).join('')
    : q ? '' : '<p class="empty">같은 계산을 3번 하면 여기와 계산기 칩에 자동으로 올라와요. 예를 들어 가격마다 × 1.1 + 3,000을 계속 계산하면 칩 하나로 끝나요.</p>';
  if (!q) h += '<p class="sect">계산식 묶음<small>눌러서 한 번에 넣기</small></p><div class="packs">' + PACKS.map(k => {
    const n = k.items.filter(i => S.presets.some(p => p.id === i.id)).length;
    return `<button class="pack" type="button" data-act="pack" data-pk="${k.id}"><b>${k.name}</b><span>${k.desc}</span><small>${n ? `${n}/${k.items.length}개 넣음` : `${k.items.length}개`}</small></button>`;
  }).join('') + '<button class="pack imp" type="button" data-act="import"><b>공유받은 계산식</b><span>카톡으로 받은 링크를 붙여 넣어 넣기</span><small>붙여 넣기</small></button></div>';
  const isB = p => /^b-/.test(p.id);
  const row = p => `<div class="prow"><button class="pmain" type="button" data-act="pcalc" data-pid="${esc(p.id)}"><span class="pname">${esc(p.name)}</span><span class="pform">${esc(prettyFormula(p.f))}</span>${p.note ? `<span class="pnote">${esc(p.note)}</span>` : ''}</button><div class="pact"><button class="iconbtn star" type="button" data-act="pin" data-pid="${esc(p.id)}" aria-pressed="${!!p.pin}" aria-label="계산기 칩에 표시">${ICON.star}</button><button class="iconbtn" type="button" data-act="pshare" data-pid="${esc(p.id)}" aria-label="공유">${ICON.share}</button><button class="iconbtn" type="button" data-act="pedit" data-pid="${esc(p.id)}" aria-label="고치기">${ICON.edit}</button></div></div>`;
  const shown = S.presets.filter(p => qMatch(q, p.name + ' ' + prettyFormula(p.f) + ' ' + p.f + ' ' + (p.note || '')));
  const mine = shown.filter(p => !isB(p)), base = shown.filter(isB);
  if (!q || mine.length) h += '<p class="sect">내가 넣은 계산식<small>★ 켜면 계산기 칩에 보여요</small></p>';
  h += mine.length ? mine.map(row).join('') : q ? '' : '<p class="empty">아직 없어요. 위의 ‘새 계산식’으로 만들거나, 계산 기록을 길게 눌러 만들면 돼요.</p>';
  if (base.length) h += '<p class="sect">기본 계산식<small>가늠에 들어 있는 계산이에요</small></p>' + base.map(row).join('');
  if (q && !autosQ.length && !shown.length) h += `<p class="qnone">‘${esc(q)}’${eul(q)} 찾지 못했어요. 다른 단어로 찾아 주세요.</p>`;
  if (!q && BUILTIN.some(b => !S.presets.find(p => p.id === b.id))) h += '<button class="linkbtn" type="button" data-act="restore">기본 계산식 다시 넣기</button>';
  el.plist.innerHTML = h;
  el.plist.scrollTop = sc;
}

/* ───── 아래에서 올라오는 창 ───── */
let sheetOpen = false, lastFocus = null, sheetDirty = false;
function openSheet(html, mount) {
  lastFocus = document.activeElement; sheetDirty = false;
  el.sheet.innerHTML = '<div class="sheet-in">' + html + '</div>';
  el.sheet.scrollTop = 0;
  el.sheetWrap.hidden = false;
  sheetOpen = true;
  requestAnimationFrame(() => requestAnimationFrame(() => el.sheetWrap.classList.add('on')));
  if (mount) mount(el.sheet.firstElementChild);
  try { el.sheet.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
}
function closeSheet() {
  if (!sheetOpen) return;
  sheetOpen = false;
  el.sheetWrap.classList.remove('on');
  setTimeout(() => { if (!sheetOpen) { el.sheetWrap.hidden = true; el.sheet.innerHTML = ''; } }, 200);
  if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* 무시 */ } }
}

function sheetPresetCalc(p, x0) {
  const info = presetInfo(p);
  if (info.err) return sheetPresetEdit(p);
  const fromPreset = S.tab === 'preset', target = S.tab === 'fx' ? S.fx : S.calc;
  const xv = x0 != null ? x0 : edValue(target);
  const vals = Object.assign({}, p.vals);
  if (info.primary && xv != null) vals[info.primary] = xv;
  const fields = info.vars.map((v, i) => `<div class="field"><label for="pv${i}">${esc(varLabel(v))}${i === 0 && xv != null ? `<small>${S.tab === 'fx' ? '환율 화면 값' : '계산기 값'}</small>` : ''}</label><input class="inp" data-nosave id="pv${i}" data-var="${esc(v)}" inputmode="decimal" autocomplete="off" enterkeyhint="done" value="${typeof vals[v] === 'number' ? esc(String(vals[v])) : ''}"></div>`).join('');
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>${esc(p.name)}</h2>${p.note ? `<p class="hint">${esc(p.note)}</p>` : ''}</div>${CLOSE}</div>
    <p class="pform">${esc(prettyFormula(p.f))}</p>
    ${fields}
    <div class="res"><span>결과</span><b id="pres">–</b></div>
    <div class="btns"><button class="btn sec" type="button" data-act="pcopy">복사</button><button class="btn pri" type="button" data-act="papply">${S.tab === 'fx' ? '환율에 넣기' : '계산기에 넣기'}</button></div>`, sh => {
    const inputs = Array.from(sh.querySelectorAll('input[data-var]'));
    const out = $('#pres', sh);
    let result = null, cur = {};
    const upd = () => {
      cur = {}; let bad = '';
      inputs.forEach(inp => {
        const raw = inp.value.trim(), name = varLabel(inp.dataset.var);
        if (!raw) { bad = bad || `${name} 값을 넣어 주세요`; return; }
        try { cur[inp.dataset.var] = calc(raw); } catch (e) { bad = bad || `${name}: ${e.message}`; }
      });
      if (!bad) { try { result = presetRound(p, calc(p.f, cur)); } catch (e) { bad = e.message; } }
      if (bad) { result = null; out.textContent = bad; out.className = 'bad'; } else { out.textContent = fmt(short2(result)) + (askUnit(p) ? ' ' + askUnit(p) : ''); out.className = ''; }
    };
    inputs.forEach(i => i.addEventListener('input', upd));
    upd();
    $('[data-act="papply"]', sh).addEventListener('click', () => {
      if (result == null) { const empty = inputs.find(i => !i.value.trim()); if (empty) empty.focus(); return; }
      /* 미리 채워 둔 값(할인율·인원·배송비 등)만 이번 값으로 기억. 계산기 숫자나 매번 넣는 값은 기억하지 않아요 */
      info.secondary.forEach(v => { if (p.vals && typeof p.vals[v] === 'number') p.vals[v] = cur[v]; });
      /* 주유 계산끼리 기름값을 맞추고, 계기판으로 구한 연비는 다른 주유 계산에 넣어요 */
      if (askUnit(p)) S.presets.forEach(q => {
        if (q === p || !askUnit(q) || !q.vals) return;
        if (cur['기름값'] > 0 && typeof q.vals['기름값'] === 'number') q.vals['기름값'] = cur['기름값'];
        if (p.id === 'b-eff' && result > 0 && result < 60 && typeof q.vals['연비'] === 'number') q.vals['연비'] = result;
      });
      if (p.id === 'b-eff' && result > 0 && result < 60) setTimeout(() => toast('연비 ' + fmt(result) + 'km/L를 주유 계산에 넣었어요'), 400);
      const label = recLabel(p, cur), r = result;
      closeSheet();
      if (fromPreset) S.tab = 'calc';
      commit(fromPreset ? S.calc : editor(), r, { l: label, x: info.primary ? cur[info.primary] : null });
    });
    $('[data-act="pcopy"]', sh).addEventListener('click', () => { if (result != null) copyText(String(short2(result))); });
    const empty = inputs.find(i => !i.value.trim());
    if (empty) setTimeout(() => empty.focus(), 230);
  });
}

function sheetPresetEdit(p, seed) {
  const sug = p ? null : (seed || lastLearnable());
  const symMap = { '□': '□', '×': ' × ', '÷': ' ÷ ', '+': ' + ', '−': ' − ', '(': '(', ')': ')', '%': '%' };
  openSheet(`<div class="grab"></div>
    <div class="shead"><h2>${p ? '계산식 고치기' : '새 계산식'}</h2>${CLOSE}</div>
    ${sug ? `<button class="suggest" type="button" data-act="sug"><span>방금 한 계산으로 만들기</span><b>${esc(prettyExpr(sug.e))}</b><span>첫 숫자를 바꿔 넣을 수 있는 계산식으로 만들어요</span></button>` : ''}
    <label class="lbl" for="peF">계산식</label>
    <input class="inp txt" id="peF" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" placeholder="예: 가격 × (1 − 할인율 ÷ 100)" value="${p ? esc(p.f) : ''}">
    <div class="syms" id="peSyms">${Object.keys(symMap).map(c => `<button class="sym" type="button" data-sym="${c}">${c}</button>`).join('')}</div>
    <p class="hint">가격·인원처럼 이름을 쓰면 입력칸이 저절로 생겨요. 첫 번째 이름에는 계산기 숫자가 들어가요. □는 ‘지금 숫자’라는 뜻이에요.</p>
    <div id="peVars"></div>
    <label class="lbl" for="peName">이름 <small>비워 두면 계산식이 이름이 돼요</small></label>
    <input class="inp txt" id="peName" maxlength="20" autocomplete="off" placeholder="예: 택배비 포함" value="${p ? esc(p.name) : ''}">
    <p class="hint" id="peCheck" aria-live="polite"></p>
    <div class="btns">${p ? '<button class="btn danger" type="button" data-act="pdel">지우기</button>' : ''}<button class="btn pri" type="button" data-act="psave">저장</button></div>`, sh => {
    const fIn = $('#peF', sh), nIn = $('#peName', sh), box = $('#peVars', sh), chk = $('#peCheck', sh);
    const dv = Object.assign({}, p ? p.vals : {});
    let vars = null, sig = null;
    const readDefaults = () => box.querySelectorAll('input[data-var]').forEach(i => {
      const raw = i.value.trim();
      if (!raw) delete dv[i.dataset.var];
      else { try { dv[i.dataset.var] = calc(raw); } catch (e) { /* 입력 중 */ } }
    });
    const say = (msg, bad) => { chk.textContent = msg; chk.className = bad ? 'hint err' : 'hint'; };
    function upd() {
      readDefaults();
      const f = fIn.value.trim();
      if (!f) { vars = null; sig = ''; box.innerHTML = ''; say(''); return; }
      try { vars = compile(f).vars; } catch (e) { vars = null; say(e.message, true); return; }
      const sec = vars.slice(1), nsig = sec.join('\u0001');
      if (nsig !== sig) {
        sig = nsig;
        box.innerHTML = sec.length ? '<p class="lbl">미리 채워 둘 값 <small>계산할 때 바꿀 수 있어요</small></p>' + sec.map((v, i) => `<div class="field"><label for="pd${i}">${esc(varLabel(v))}</label><input class="inp" id="pd${i}" data-var="${esc(v)}" inputmode="decimal" autocomplete="off" value="${typeof dv[v] === 'number' ? esc(String(dv[v])) : ''}"></div>`).join('') : '';
      }
      const x = edValue(S.calc), sample = x != null && x !== 0 ? x : 10000;
      const vals = Object.assign({}, dv);
      if (vars[0]) vals[vars[0]] = sample;
      const missing = sec.filter(v => typeof vals[v] !== 'number');
      if (missing.length) return say(`✓ 계산식 확인 · ${missing.map(varLabel).join(', ')} 값은 계산할 때 넣어요`);
      try {
        const r = calc(f, vals);
        say(vars.length ? `✓ 예) ${varLabel(vars[0])} ${fmt(sample)} → ${fmt(r)}` : `✓ 결과 ${fmt(r)}`);
      } catch (e) { say(e.message, true); }
    }
    fIn.addEventListener('input', upd);
    box.addEventListener('input', upd);
    const syms = $('#peSyms', sh);
    syms.addEventListener('pointerdown', e => { if (e.target.closest('[data-sym]')) e.preventDefault(); });
    syms.addEventListener('click', e => {
      const b = e.target.closest('[data-sym]');
      if (!b) return;
      const t = symMap[b.dataset.sym], s = fIn.selectionStart == null ? fIn.value.length : fIn.selectionStart, en = fIn.selectionEnd == null ? s : fIn.selectionEnd;
      fIn.value = fIn.value.slice(0, s) + t + fIn.value.slice(en);
      fIn.focus();
      try { fIn.setSelectionRange(s + t.length, s + t.length); } catch (er) { /* 무시 */ }
      upd();
    });
    const sb = $('[data-act="sug"]', sh);
    if (sb) sb.addEventListener('click', () => {
      fIn.value = prettyFormula('□' + sug.tail);
      if (!nIn.value.trim()) nIn.value = prettyExpr(sug.tail);
      sb.remove();
      upd();
    });
    if (sb && seed) sb.click();
    $('[data-act="psave"]', sh).addEventListener('click', () => {
      upd();
      const f = fIn.value.trim();
      if (!f) { say('계산식을 넣어 주세요', true); fIn.focus(); return; }
      if (!vars) { fIn.focus(); return; }
      const vals = {};
      vars.slice(1).forEach(v => { if (typeof dv[v] === 'number') vals[v] = dv[v]; });
      const name = (nIn.value.trim() || prettyFormula(f)).slice(0, 24);
      if (!p && !presetRoom()) return;
      if (p) {
        if (p.f !== f) { delete p.chip; delete p.order; delete p.note; delete p.dp; }
        p.f = f; p.name = name; p.vals = vals;
      } else S.presets.push({ id: 'u' + Date.now().toString(36), name, f, vals, pin: true });
      closeSheet();
      changed();
      toast(p ? '고쳤어요' : '저장했어요 · 계산기 칩에 나와요');
    });
    const del = $('[data-act="pdel"]', sh);
    if (del) {
      let armed = false, t = 0;
      del.addEventListener('click', () => {
        if (!armed) { armed = true; del.textContent = '한 번 더 누르면 지워요'; t = setTimeout(() => { armed = false; del.textContent = '지우기'; }, 3000); return; }
        clearTimeout(t);
        const i = S.presets.indexOf(p);
        if (i >= 0) S.presets.splice(i, 1);
        closeSheet();
        changed();
        toast('지웠어요', i >= 0 ? ['되돌리기', () => { S.presets.splice(i, 0, p); changed(); }] : null);
      });
    }
    upd();
    if (!p && (!sug || seed)) setTimeout(() => fIn.focus(), 230);
  });
}

function sheetPack(k) {
  const has = it => S.presets.some(p => p.id === it.id);
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>${esc(k.name)} 묶음</h2><p class="hint">넣은 계산식은 ★를 켜면 계산기 칩에 나와요.</p></div>${CLOSE}</div>
    <div id="pkList"></div>
    <div class="btns"><button class="btn pri" type="button" data-act="pkall"></button></div>`, sh => {
    const draw = () => {
      $('#pkList', sh).innerHTML = k.items.map(i => `<div class="prow"><div class="pmain"><span class="pname">${esc(i.name)}</span><span class="pform">${esc(prettyFormula(i.f))}</span>${i.note ? `<span class="pnote">${esc(i.note)}</span>` : ''}</div><div class="pact">${has(i) ? '<span class="added">넣음</span>' : `<button class="btn sec sm" type="button" data-add="${i.id}">넣기</button>`}</div></div>`).join('');
      const left = k.items.filter(i => !has(i)).length, all = $('[data-act="pkall"]', sh);
      all.disabled = !left;
      all.textContent = left ? `${left}개 모두 넣기` : '모두 넣었어요';
    };
    const add = it => { if (!has(it) && presetRoom()) S.presets.push(Object.assign(clone(it), { pin: false })); };
    sh.addEventListener('click', e => {
      const b = e.target.closest('[data-add]');
      if (b) { add(k.items.find(i => i.id === b.dataset.add)); changed(); draw(); return toast('넣었어요 · ★를 켜면 칩에 나와요'); }
      if (e.target.closest('[data-act="pkall"]')) { if (!presetRoom(k.items.filter(i => !has(i)).length)) return; k.items.forEach(add); changed(); draw(); toast(`${k.name} 묶음을 넣었어요`); }
    });
    draw();
  });
}

/* 시간대가 바뀌어 해외로 보이면 그 나라 통화를 환율 맨 위에 (한 번만, 되돌리기 가능).
   처음 설치했을 때 이미 해외에 있어도 똑같이 해요. 한국 시간대면 그대로 둬요 */
function tzCurrency() {
  if (DEMO) return;
  const [tz, c] = tzCode();
  if (!tz || tz === S.tz) return;
  S.tz = tz; save();
  if (!c || c === 'KRW' || !hasOwn(CUR, c) || !S.rates.r[c]) return;
  const L = S.fx.list, before = L.slice(), was = S.fx.active;
  const i = L.indexOf(c);
  if (i === 0) return;
  if (i > 0) L.splice(i, 1);
  L.unshift(c);
  changed();
  toast(`지금 있는 곳의 통화(${CUR[c][1]} ${CUR[c][0]})를 환율 맨 위에 넣었어요`, ['되돌리기', () => { S.fx.list = before; S.fx.active = was; changed(); }]);
}

/* ───── 프리셋 공유: 링크 하나에 계산식을 담는다 ───── */
function encPreset(p) {
  const o = { n: p.name, f: p.f }, v = {};
  presetInfo(p).secondary.forEach(k => { if (p.vals && typeof p.vals[k] === 'number') v[k] = p.vals[k]; });
  if (Object.keys(v).length) o.v = v;
  if (p.chip) o.c = p.chip;
  if (typeof p.dp === 'number') o.d = p.dp;
  if (p.note) o.t = p.note;
  if (Array.isArray(p.order)) o.o = p.order;
  let bin = '';
  new TextEncoder().encode(JSON.stringify(o)).forEach(x => { bin += String.fromCharCode(x); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function decPreset(text) {
  const m = /p\.html#([A-Za-z0-9_-]{8,2400})/.exec(text) || /^([A-Za-z0-9_-]{8,2400})$/.exec(String(text).trim());
  if (!m) return null;
  try {
    const b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(b64 + '='.repeat((4 - b64.length % 4) % 4)), c => c.charCodeAt(0));
    const o = JSON.parse(new TextDecoder().decode(bytes));
    if (!o || typeof o.n !== 'string' || typeof o.f !== 'string') return null;
    const name = o.n.trim().slice(0, 24), f = o.f.trim();
    if (!name || !f || f.length > 120) return null;
    const vars = compile(f).vars;
    const p = { id: 's' + Date.now().toString(36), name, f, vals: {}, pin: true };
    if (o.v && typeof o.v === 'object') vars.slice(1).forEach(k => { if (hasOwn(o.v, k) && typeof o.v[k] === 'number' && isFinite(o.v[k])) p.vals[k] = o.v[k]; });
    if (typeof o.c === 'string' && o.c.length <= 30) p.chip = o.c;
    if (o.d === 0 || o.d === 1 || o.d === 2) p.dp = o.d;
    if (typeof o.t === 'string') p.note = o.t.slice(0, 80);
    if (Array.isArray(o.o)) p.order = o.o.filter(x => typeof x === 'string' && vars.includes(x));
    return p;
  } catch (e) { return null; }
}
function shareText(p) {
  return `[${APP.name}] 계산식 ‘${p.name}’\n${prettyFormula(p.f)}\n\n눌러서 내 계산기에 넣기:\n${APP.shareBase}p.html#${encPreset(p)}`;
}
function sharePreset(p) {
  const text = shareText(p);
  if (NATIVE && NATIVE.shareText) { NATIVE.shareText(text); return; }
  try {
    if (navigator.share) { navigator.share({ text }).catch(e => { if (!e || e.name !== 'AbortError') sheetShare(p, text); }); return; }
  } catch (e) { /* 아래 창으로 */ }
  sheetShare(p, text);
}
function sheetShare(p, text) {
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>‘${esc(p.name)}’ 공유</h2><p class="hint">카톡이나 문자에 붙여 넣으면 받은 사람이 링크를 눌러 바로 넣을 수 있어요.</p></div>${CLOSE}</div>
    <div class="sharebox">${esc(text)}</div>
    <div class="btns"><button class="btn pri" type="button" data-act="scopy">복사하기</button></div>`, sh => {
    $('[data-act="scopy"]', sh).addEventListener('click', () => copyText(text, '복사했어요. 카톡에 붙여 넣어 주세요'));
  });
}
function sheetImport(pre) {
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>공유받은 계산식 넣기</h2><p class="hint">받은 메시지를 통째로 붙여 넣어도 돼요.</p></div>${CLOSE}</div>
    <label class="lbl" for="imT">받은 링크</label>
    <textarea class="ta" id="imT" spellcheck="false" autocomplete="off" placeholder="여기에 붙여 넣기">${esc(pre || '')}</textarea>
    <div id="imP"></div>
    <div class="btns"><button class="btn pri" type="button" data-act="imadd" disabled>넣기</button></div>`, sh => {
    const ta = $('#imT', sh), box = $('#imP', sh), btn = $('[data-act="imadd"]', sh);
    let got = null;
    const upd = () => {
      const v = ta.value.trim();
      got = v ? decPreset(v) : null;
      btn.disabled = !got;
      if (!v) { box.innerHTML = ''; return; }
      box.innerHTML = got
        ? `<div class="prow"><div class="pmain"><span class="pname">${esc(got.name)}</span><span class="pform">${esc(prettyFormula(got.f))}</span>${got.note ? `<span class="pnote">${esc(got.note)}</span>` : ''}</div></div>`
        : '<p class="hint err">계산식 링크를 찾지 못했어요. 받은 메시지를 통째로 붙여 넣어 주세요.</p>';
    };
    ta.addEventListener('input', upd);
    btn.addEventListener('click', () => {
      if (!got) return;
      closeSheet();
      if (S.presets.some(p => p.f === got.f && p.name === got.name)) return toast('이미 있는 계산식이에요');
      if (!presetRoom()) return;
      S.presets.push(got);
      changed();
      toast(`‘${got.name}’${eul(got.name)} 넣었어요 · 계산기 칩에 나와요`);
    });
    upd();
    if (!pre) setTimeout(() => ta.focus(), 230);
  });
}
/* 앱(APK)에서 공유 링크로 열렸을 때 부르는 입구 */
window.ddImportPreset = code => sheetImport(String(code || ''));
/* 웹 버전: 공유 링크 페이지(p.html#코드)가 app/#p=코드 로 넘겨 주면 바로 넣기 창 */
setTimeout(() => { try { const h = location.hash; if (/^#p=[A-Za-z0-9_-]{8,}$/.test(h)) { sheetImport(h.slice(3)); history.replaceState(null, '', location.pathname); } } catch (e) { /* 무시 */ } }, 300);

function sheetCx() {
  const list = Array.from(new Set(S.fx.list.concat([S.cx.from, S.cx.to])));
  const chips = key => list.map(c => `<button class="cchip" type="button" data-cx="${key}" data-code="${c}" aria-pressed="${S.cx[key] === c}">${CUR[c][1]} ${c}</button>`).join('');
  openSheet(`<div class="grab"></div>
    <div class="shead"><h2>계산기 환율 표시</h2>${CLOSE}</div>
    <button class="switch" type="button" role="switch" aria-checked="${S.cx.on}" data-act="cxon">계산 결과 아래에 환율 보기<i aria-hidden="true"></i></button>
    <p class="lbl">계산하는 돈</p><div class="chips">${chips('from')}</div>
    <p class="lbl">바꿔서 볼 돈</p><div class="chips">${chips('to')}</div>
    <p class="hint">통화는 환율 탭의 ‘통화 추가·빼기’에서 더 넣을 수 있어요.</p>`, sh => {
    sh.addEventListener('click', e => {
      const sw = e.target.closest('[data-act="cxon"]');
      if (sw) { S.cx.on = !S.cx.on; sw.setAttribute('aria-checked', String(S.cx.on)); changed(); return; }
      const b = e.target.closest('[data-cx]');
      if (!b) return;
      const key = b.dataset.cx, other = key === 'from' ? 'to' : 'from';
      if (S.cx[other] === b.dataset.code) S.cx[other] = S.cx[key];
      S.cx[key] = b.dataset.code;
      S.cx.on = true;
      sh.querySelectorAll('[data-cx]').forEach(x => x.setAttribute('aria-pressed', String(S.cx[x.dataset.cx] === x.dataset.code)));
      $('[data-act="cxon"]', sh).setAttribute('aria-checked', 'true');
      changed();
    });
  });
}

function sheetCurrencies() {
  const codes = Object.keys(CUR).filter(c => S.rates.r[c]);
  openSheet(`<div class="grab"></div>
    <div class="shead"><h2>통화 고르기</h2>${CLOSE}</div>
    <input class="inp txt" id="curQ" type="search" placeholder="나라나 통화 찾기 (예: 베트남, VND)" autocomplete="off">
    <ul class="curlist" id="curList">${codes.map(c => `<li><button class="curitem" type="button" data-code="${c}" aria-pressed="${S.fx.list.includes(c)}"><span class="flag" aria-hidden="true">${CUR[c][1]}</span><span class="code">${c}</span><span class="cname">${CUR[c][0]}</span><span class="ck">${ICON.check}</span></button></li>`).join('')}</ul><p class="qnone" id="curNone" hidden></p>`, sh => {
    const q = $('#curQ', sh), none = $('#curNone', sh);
    q.addEventListener('input', () => {
      const t = q.value.trim();
      let n = 0;
      sh.querySelectorAll('#curList li').forEach(li => {
        const c = li.firstElementChild.dataset.code, nm = li.querySelector('.cname');
        const lands = (CUR_LAND[c] || '').split(' ').filter(Boolean);
        const byName = qMatch(t, c + ' ' + CUR[c][0]);
        const hit = byName ? [] : lands.filter(l => qMatch(t, l));
        li.hidden = !byName && !hit.length;
        /* 나라 이름으로 찾았으면 어느 나라 통화인지 같이 보여 줘요 (예: 유로 · 핀란드) */
        nm.textContent = CUR[c][0] + (hit.length ? ' · ' + hit.slice(0, 2).join(', ') : '');
        if (!li.hidden) n++;
      });
      none.hidden = n > 0;
      if (!n) none.textContent = `‘${t}’${eul(t)} 찾지 못했어요. 나라 이름이나 통화 코드(예: USD)로 찾아 주세요.`;
    });
    $('#curList', sh).addEventListener('click', e => {
      const b = e.target.closest('[data-code]');
      if (!b) return;
      const c = b.dataset.code, L = S.fx.list, i = L.indexOf(c);
      if (i >= 0) {
        if (L.length <= 1) return toast('통화를 하나는 남겨 둬야 해요');
        const wasActive = S.fx.active === c;
        L.splice(i, 1);
        if (wasActive) fxSelect(L[0], true);
      } else L.push(c);
      b.setAttribute('aria-pressed', String(L.includes(c)));
      changed();
    });
  });
}

/* ───── 새 버전 확인 (앱: 폰이 GitHub에서 확인 · 웹: GitHub 공개 릴리스 정보만 읽음, 보내는 정보 없음) ───── */
const RELEASES = 'https://github.com/' + APP.repo + '/releases/';
const curNo = () => CODE;
const LATEST = { v: 0, cur: curNo(), url: '', checking: false, failed: false, at: 0 };
try { const o = JSON.parse(localStorage.getItem('ganeum-latest') || 'null'); if (o && !NATIVE && +o.v > 0) { LATEST.v = +o.v; LATEST.at = +o.at || 0; } } catch (e) { /* 무시 */ }
const hasNew = () => !!(LATEST.v && LATEST.v > LATEST.cur);
/* 새 버전이 있으면 왼쪽 아래 버전 글자를 노란색으로 */
function paintVer() {
  el.ver.classList.toggle('new', hasNew());
  el.ver.setAttribute('aria-label', hasNew() ? `버전 ${APP.label}, 새 버전${LATEST.name ? '(v' + LATEST.name + ')' : ''}이 나왔어요` : `버전 ${APP.label}, 앱 정보와 업데이트 내용`);
  updPaint();
}
window.onLatest = (v, cur) => { LATEST.v = +v || 0; LATEST.cur = +cur || LATEST.cur; LATEST.checking = false; LATEST.failed = false; LATEST.at = Date.now(); paintVer(); };
window.onLatestFail = () => { LATEST.checking = false; LATEST.failed = true; paintVer(); };
/* 앱 안에서 새 버전 받기 (안드로이드 앱): 받는 중 % → 검사 → 설치 화면. 안 되면 브라우저로 받기 */
const INAPP = !!(NATIVE && NATIVE.installUpdate);
const UPD = { st: '', n: -1, why: '' };
const UPD_KEY = 'ganeum-upd-wait';
const UPD_WHY = {
  net: '인터넷 연결을 확인하고 다시 해 주세요.',
  size: '파일이 예상보다 커서 받기를 멈췄어요.',
  bad: '받은 파일이 망가졌어요. 다시 받아 주세요.',
  pkg: '가늠 앱 파일이 아니라서 설치하지 않았어요.',
  sign: '가늠에서 만든 파일인지 확인되지 않아 설치하지 않았어요.',
  old: '받은 파일이 지금 쓰는 버전과 같거나 더 예전 버전이에요.',
  none: '새 버전 파일을 찾지 못했어요.',
  open: '설치 화면을 열지 못했어요.'
};
function updWait(on) { try { if (on) localStorage.setItem(UPD_KEY, String(Date.now())); else localStorage.removeItem(UPD_KEY); } catch (e) { /* 무시 */ } }
function updGet() {
  if (!INAPP) { try { NATIVE.updateInBrowser ? NATIVE.updateInBrowser() : NATIVE.openUpdate(); } catch (e) { /* 무시 */ } return; } // 팝업 없이 바로 브라우저로 받기
  if (UPD.st === 'dl') return;
  UPD.st = 'dl'; UPD.n = -1; UPD.why = ''; updPaint();
  try { NATIVE.installUpdate(); } catch (e) { UPD.st = 'fail'; UPD.why = 'open'; updPaint(); }
}
window.AppInfo = Object.assign(window.AppInfo || {}, {
  updState: (st, v) => {
    UPD.st = String(st || ''); UPD.n = UPD.st === 'dl' ? Math.max(-1, Math.min(100, Math.round(+v))) : -1; UPD.why = UPD.st === 'fail' ? String(v || '') : '';
    if (isNaN(UPD.n)) UPD.n = -1;
    updWait(UPD.st === 'perm');
    updPaint();
  },
  /* 앱을 켤 때 뜨는 '새 버전이 나왔어요' 알림에서 '업데이트'를 누름 */
  updStart: () => { if (!sheetOpen) sheetVersion(); updGet(); }
});
function updText() {
  if (APP.preview) return '미리보기에서는 새 버전을 확인하지 않아요. 앱에서는 자동으로 확인해요.';
  if (INAPP && UPD.st === 'dl') return (UPD.n >= 0 ? `새 버전 받는 중 <b>${UPD.n}%</b>` : '새 버전 받는 중이에요…') + `<span class="upbar" aria-hidden="true"><i style="width:${Math.max(0, UPD.n)}%"></i></span>`;
  if (INAPP && UPD.st === 'ok') return "다 받았어요. 열린 설치 화면에서 '업데이트'를 눌러 주세요. 계산 기록과 계산식은 그대로 남아요.";
  if (INAPP && UPD.st === 'perm') return "처음 한 번만 설치 허용이 필요해요. 열린 설정 화면에서 '이 출처 허용'을 켜고 돌아오면 이어서 설치해요.";
  if (INAPP && UPD.st === 'permno') return "설치 허용이 꺼져 있어서 설치하지 못했어요. '이 출처 허용'을 켜고 다시 해 보거나 브라우저로 받아 주세요.";
  if (INAPP && UPD.st === 'fail') return '새 버전을 받지 못했어요. ' + (UPD_WHY[UPD.why] || UPD_WHY.net);
  if (LATEST.checking) return '새 버전을 확인하는 중이에요…';
  if (hasNew()) return `새 버전${LATEST.name ? '(<b class="upv">v' + esc(LATEST.name) + '</b>)' : ''}이 나왔어요.${APP.web ? ' 아래 버튼을 누르면 새 버전으로 바뀌어요.' : ''}`;
  if (LATEST.failed) return '새 버전을 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.';
  return LATEST.v ? '지금 쓰는 버전이 최신이에요.' : '새 버전 확인을 눌러 주세요.';
}
function updPaint() {
  if (!sheetOpen) return;
  const m = $('#updMsg', el.sheet), row = $('#updRow', el.sheet);
  if (m) m.innerHTML = updText();
  if (!row) return;
  const B = (k, t, main, dis) => `<button class="btn ${main ? 'main' : 'sec'}" type="button" data-upd="${k}"${dis ? ' disabled' : ''}>${t}</button>`;
  if (APP.preview) row.innerHTML = '';
  else if (INAPP && UPD.st === 'dl') row.innerHTML = B('get', '받는 중…', true, true);
  else if (INAPP && UPD.st === 'ok') row.innerHTML = B('get', '설치 화면 다시 열기', true);
  else if (INAPP && UPD.st === 'perm') row.innerHTML = B('get', '설치 허용 켜러 가기', true);
  else if (INAPP && (UPD.st === 'permno' || UPD.st === 'fail')) row.innerHTML = B('get', '다시 해 보기', true) + B('web', '브라우저로 받기');
  else row.innerHTML = (hasNew() ? B('get', '업데이트', true) : '') + `<button class="btn ai-chk${LATEST.checking ? ' spin' : ''}" type="button" data-upd="check" aria-label="새 버전 확인" title="새 버전 확인"${LATEST.checking ? ' disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8.1 8.1 0 0 0-15.5-2m-.5-4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></button>`;
}
function checkLatest() {
  if (APP.preview || LATEST.checking) return;
  if (NATIVE) { LATEST.checking = true; updPaint(); try { NATIVE.checkUpdate ? NATIVE.checkUpdate() : NATIVE.openUpdate(); } catch (e) { window.onLatestFail(); } if (!NATIVE.checkUpdate) LATEST.checking = false; return; }
  LATEST.checking = true; LATEST.failed = false; updPaint();
  fetchJSON('https://api.github.com/repos/' + APP.repo + '/releases/latest', 8000).then(j => {
    const n = +String(j && j.tag_name || '').replace(/\D/g, '');
    if (!n) throw new Error('tag');
    const u = String(j.html_url || '');
    const nm = String(j && j.name || '').match(/v(\d+(?:\.\d+)+)\s*$/); LATEST.name = nm ? nm[1] : '';
    LATEST.v = n; LATEST.url = u.indexOf(RELEASES) === 0 ? u : RELEASES + 'latest'; LATEST.at = Date.now();
    try { localStorage.setItem('ganeum-latest', JSON.stringify({ v: n, at: LATEST.at })); } catch (e) { /* 무시 */ }
    LATEST.checking = false; paintVer();
  }).catch(() => { LATEST.checking = false; LATEST.failed = true; paintVer(); });
}
function autoUpdateCheck() {
  if (!APP.web || DEMO) return;
  if (Date.now() - LATEST.at > 30 * 60e3) checkLatest(); else paintVer();
}
/* 앱: 뒤로 가기 키 — 창을 닫고, 다른 탭이면 계산기로, 아니면 앱 종료 */
window.onBackKey = () => {
  if (sheetOpen) { if (!leaveCheck()) closeSheet(); return true; }
  if (DEMO) { demoOff(); return true; }
  if (S.tab !== 'calc') { setTab('calc'); return true; }
  return false;
};
/* 앱: 다른 앱에서 '공유 → 가늠'으로 받은 글, 또는 공유 링크로 열림 */
window.onSharedText = t => { if (decPreset(String(t || ''))) sheetImport(String(t)); else toast('가늠 계산식 링크가 아니에요'); };
/* 버전 정보 창: 다른 앱들과 같은 순서 (상태·새 버전 확인 → 백업 → 화면 → 업데이트 내용 → 개인정보) */
function sheetVersion() {
  bakClose(); // 정보 창을 열면 백업 알림 줄을 먼저 닫는다 (겹쳐 보임, 12/23)
  openSheet(`<div class="vsheet ai-sheet"><div class="grab"></div>
    <div class="shead"><h2 class="ai-h">${APP.name}<span class="vtag ai-v${hasNew() ? ' up' : ''}">${APP.label}</span></h2>${CLOSE}</div>
    <div class="ai-card"><p class="hint ai-st" id="updMsg" role="status"></p>
    <div class="row ai-row" id="updRow"></div></div>
    <div class="ai-card"><p class="lbl ai-t">내 기록 백업</p>
    <div id="bkBox"></div></div>
    <div class="ai-card"><p class="lbl ai-t">화면</p>
    <div class="vset" id="vset">${viewHTML()}</div></div>
    <div class="ai-card"><p class="lbl ai-t">업데이트 내용</p>
    <ul class="notes">${noteLis().slice(0, 3).join('')}</ul>${noteOlds()}</div>
    <div class="ai-card"><p class="lbl ai-t">개인정보</p>
    <p class="hint">계산 기록과 계산식은 ${NATIVE ? '이 폰' : '이 브라우저'}에만 저장돼요. 백업 파일은 내가 고른 곳에만 저장되고 인터넷으로 보내지 않아요. 인터넷은 환율을 받고 새 버전을 확인하고 받을 때만 쓰고, 내 정보는 보내지 않아요.</p></div></div>`, sh => {
    bkMount(sh); viewMount(sh); updPaint();
    $('#updRow', sh).addEventListener('click', e => {
      const b = e.target.closest('[data-upd]'); if (!b) return;
      if (b.dataset.upd === 'check') return checkLatest();
      if (b.dataset.upd === 'web') { try { NATIVE.updateInBrowser ? NATIVE.updateInBrowser() : NATIVE.openUpdate(); } catch (er) { /* 무시 */ } return; }
      if (NATIVE) updGet();
      else { try { location.reload(); } catch (er) { /* 무시 */ } }
    });
    if (!APP.preview && !LATEST.checking && (NATIVE ? !LATEST.v : Date.now() - LATEST.at > 600e3)) checkLatest();
  });
}


/* ───── 화면: 밝게·어둡게, 글자 크기 (이 폰에만 저장) ───── */
const VIEW_KEY = 'ganeum-view';
const VIEW = (() => { try { const v = JSON.parse(localStorage.getItem(VIEW_KEY) || '{}'); return { theme: ['auto', 'light', 'dark'].includes(v.theme) && v.thLight2 ? v.theme : 'light', thLight: true, thLight2: true, /* 12/21 저장된 화면 색을 한 번 밝게 */ /* 기본 밝게(12/21), 예전 기본 auto는 한 번만 밝게 */ size: v.size === 1.2 ? 1.3 : [1, 1.1, 1.3].includes(v.size) ? v.size : 1 }; } catch (e) { return { theme: 'light', size: 1 }; } })();
function viewApply() {
  const r = document.documentElement;
  if (VIEW.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', VIEW.theme);
  document.body.style.zoom = VIEW.size === 1 ? '' : String(VIEW.size);
  r.style.setProperty('--vz', VIEW.size === 1 ? '1' : String(1 / VIEW.size)); // 버전 알약은 글자 크기를 키워도 그대로
  r.setAttribute('data-size', String(VIEW.size));
}
function viewHTML() {
  const b = (k, v, t) => `<button class="chip" type="button" data-vk="${k}" data-vv="${v}" aria-pressed="${String(VIEW[k]) === String(v)}">${t}</button>`;
  return `<div class="vrow"><span>화면 색</span>${b('theme', 'auto', '폰 설정 따라')}${b('theme', 'light', '밝게')}${b('theme', 'dark', '어둡게')}</div>
    <div class="vrow"><span>글자 크기</span>${b('size', 1, '보통')}${b('size', 1.1, '크게')}${b('size', 1.3, '아주 크게')}</div>`;
}
function viewMount(sh) {
  const box = $('#vset', sh); if (!box) return;
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-vk]'); if (!t) return;
    VIEW[t.dataset.vk] = t.dataset.vk === 'size' ? +t.dataset.vv : t.dataset.vv;
    try { localStorage.setItem(VIEW_KEY, JSON.stringify(VIEW)); } catch (er) { saveFail(); }
    viewApply(); fit(); box.innerHTML = viewHTML();
  });
}
viewApply();

/* ───── 내 기록 백업: 계산 기록·계산식·통화 목록을 파일 하나로 저장하고 불러오기 (모든 앱 같은 방식) ───── */
/* 비밀번호 잠금(선택): 비밀번호로 만든 열쇠(PBKDF2-SHA256 60만 번)로 AES-GCM 256 암호화. 비밀번호와 열쇠는 어디에도 저장하지 않아요.
   파일에 반복 횟수를 it 칸으로 적어요. it 칸이 없는 예전 파일(v1.10)은 20만 번으로 열어요. 7개 앱 모두 같은 방식 */
const PW_MIN = 8, PW_IT = 600000, PW_IT_OLD = 200000;
const LOCK = (() => {
  const ok = () => !!(window.crypto && crypto.subtle && crypto.getRandomValues && window.TextEncoder && window.TextDecoder);
  const b64 = u8 => { let t = ''; for (let i = 0; i < u8.length; i += 0x8000) t += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(t); };
  const unb64 = t => Uint8Array.from(atob(String(t || '')), c => c.charCodeAt(0));
  const key = (pw, salt, it) => crypto.subtle.importKey('raw', new TextEncoder().encode(String(pw)), 'PBKDF2', false, ['deriveKey'])
    .then(k => crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: it, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']));
  const seal = (text, pw) => {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return key(pw, salt, PW_IT).then(k => crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(text)))
      .then(ct => ({ v: 1, it: PW_IT, s: b64(salt), i: b64(iv), d: b64(new Uint8Array(ct)) }));
  };
  const open = (o, pw) => {
    if (!o || typeof o.s !== 'string' || typeof o.i !== 'string' || typeof o.d !== 'string') return Promise.reject(new Error('bad'));
    const it = o.it == null ? PW_IT_OLD : o.it;
    if (!Number.isInteger(it) || it < 100000 || it > 5000000) return Promise.reject(new Error('bad'));
    return key(pw, unb64(o.s), it).then(k => crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(o.i) }, k, unb64(o.d))).then(pt => new TextDecoder().decode(pt));
  };
  return { ok, seal, open };
})();
const BK = { msg: '', busy: false, pending: null, locked: null, weakOk: '' };
/* 안내를 다시 그려도 넣은 비밀번호가 지워지지 않게 */
function keepPw(pw) { const i = $('#bkPw', el.sheet); if (i) { i.value = pw; try { i.focus(); } catch (e) { /* 무시 */ } } }
  /* ── 백업 알림: 마지막으로 백업한 때를 기록하고, 오래 지났으면 화면 아래에 한 줄로 알려 준다 (12/23).
     앱이 APP_INFO.backup.hasData = fn -> true/false 를 주면 그걸 쓰고, 없으면 저장된 기록 크기로 짐작한다 ── */
  var BAK_ID = 'bak:' + (APP.repo || APP.name || 'app'), BAK_OLD = 30, BAK_HUSH = 14;
  function bakNum(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }
  function bakStamp(k) { try { localStorage.setItem(k, String(Date.now())); } catch (e) { /* 저장 공간이 차도 그냥 넘어간다 */ } }
  function bakMark() { bakStamp(BAK_ID + ':at'); bakClose(); }
  function bakDays() { var v = bakNum(BAK_ID + ':at'); return v ? Math.floor((Date.now() - v) / 864e5) : -1; }
  function bakLine() {
    var d = bakDays();
    return '<p class="hint">' + (d < 0 ? '아직 백업한 적이 없어요' : '마지막 백업: ' + (d === 0 ? '오늘' : d + '일 전')) + '</p>';
  }
  function bakHasData() { // 내가 만든 기록이 있을 때만 (기본 계산식·환율만으로는 알리지 않는다)
    var ids = BUILTIN.map(function (b) { return b.id; });
    return S.hist.length > 9 || S.budget.spent.length > 0 || S.presets.some(function (p) { return ids.indexOf(p.id) < 0; });
  }
  var bakHost = null;
  function bakClose() { if (bakHost) { try { bakHost.remove(); } catch (e) { /* 무시 */ } bakHost = null; fit(); } }
  function bakShow() {
    if (bakHost || !document.body) return;
    if (sheetOpen) { setTimeout(bakShow, 4000); return; } // 정보 창이 열려 있으면 닫은 뒤에 보여 준다 (겹쳐 보임, 12/27)
    var d = bakDays();
    if (d >= 0 && d < BAK_OLD) return;
    if (Date.now() - bakNum(BAK_ID + ':snz') < BAK_HUSH * 864e5) return;
    if (!bakHasData()) return;
    bakHost = document.createElement('div');
    bakHost.style.cssText = 'flex:none;padding:calc(8px + env(safe-area-inset-top,0px)) 0 4px'; // 버튼을 덮지 않게 자리를 차지하는 줄로
    $('#app').prepend(bakHost);
    var sr = bakHost.attachShadow ? bakHost.attachShadow({ mode: 'open' }) : bakHost;
    sr.innerHTML = '<style>:host{all:initial}button{font-family:inherit}' +
      '.b{font:15px/1.5 NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif;display:flex;align-items:center;gap:10px;' +
      'margin:0 10px;padding:12px 14px;border-radius:16px;background:#fffdf2;border:1px solid #F5B400;' +
      'box-shadow:0 6px 20px rgba(0,0,0,.14);color:#16202b;box-sizing:border-box;pointer-events:auto}' +
      '.t{flex:1;min-width:0}.t b{display:block;font-size:15px;font-weight:700}.t small{display:block;color:#4a5664;font-size:13px;margin-top:2px}' +
      'button{font:inherit;border:0;border-radius:12px;cursor:pointer;min-width:48px;min-height:48px}' +
      '.go{background:#16202b;color:#fff;font-weight:700;padding:0 14px}' +
      '.x{background:transparent;color:#4a5664;font-size:20px;line-height:1;width:48px}' +
      '@media (prefers-color-scheme:dark){.b{background:#2b2721;border-color:#F5B400;color:#f2f5f7}.t small{color:#c3ccd6}.go{background:#F5B400;color:#201a0c}.x{color:#c3ccd6}}' +
      '</style><div class="b"><span class="t"><b>' + (d < 0 ? '아직 백업한 적이 없어요' : '백업한 지 ' + d + '일 지났어요') + '</b>' +
      '<small>폰을 바꾸거나 앱을 지우면 기록이 사라져요</small></span>' +
      '<button class="go" type="button" data-b="now">백업</button>' +
      '<button class="x" type="button" data-b="later" aria-label="나중에 하기">\u00d7</button></div>';
    fit();
    sr.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-b]') : null; if (!t) return;
      if (t.getAttribute('data-b') === 'later') { bakStamp(BAK_ID + ':snz'); bakClose(); return; }
      sheetVersion(); // 그냥 open()은 브라우저 새 창이 열려요
      const bx = $('#bkBox', el.sheet); if (bx) bx.parentNode.scrollIntoView({ block: 'start' });
    });
  }
  setTimeout(function () { try { bakShow(); } catch (e) { /* 무시 */ } }, 2500);
function bkHTML() {
  const p = BK.pending, d = p && p.at ? new Date(p.at) : null, dis = BK.busy ? ' disabled' : '';
  let h;
  if (p) {
    let cnt = '';
    try { const m = JSON.parse(p.ls[STORE]); cnt = ` · 계산 기록 ${Array.isArray(m.hist) ? m.hist.length : 0}개 · 계산식 ${Array.isArray(m.presets) ? m.presets.length : 0}개`; } catch (e) { /* 무시 */ }
    h = `<p class="hint">${esc((d && !isNaN(d) ? `${d.getMonth() + 1}월 ${d.getDate()}일 ` : '') + `백업 (v${p.version || '?'}${cnt})`)}을 불러오면 지금 기록과 계산식이 백업 내용으로 바뀌어요.</p>
      <div class="row"><button class="btn sec bad" type="button" data-bk="apply"${dis}>불러오기</button><button class="btn main" type="button" data-bk="cancel">돌아가기</button></div>`;
  } else if (BK.locked) {
    h = `<p class="hint">🔒 비밀번호가 걸린 백업이에요. 저장할 때 넣은 비밀번호를 넣어 주세요.</p>
      <input class="pw" id="bkUpw" type="password" autocomplete="off" maxlength="40" placeholder="백업 비밀번호" aria-label="백업 비밀번호">
      <div class="row"><button class="btn main" type="button" data-bk="unlock"${dis}>열기</button><button class="btn sec" type="button" data-bk="cancel">돌아가기</button></div>`;
  } else {
    h = bakLine() + `<p class="hint">폰을 바꾸거나 앱을 지우기 전에 파일로 저장해 두면 좋아요. 파일은 내가 고른 곳에만 저장되고 인터넷으로 보내지 않아요.</p>
      ${LOCK.ok() ? `<input class="pw" id="bkPw" type="password" autocomplete="new-password" maxlength="40" placeholder="비밀번호 (선택, ${PW_MIN}글자 이상)" aria-label="백업 비밀번호 (선택, ${PW_MIN}글자 이상). 넣으면 이 비밀번호로 잠가요">` : ''}
      <div class="row"><button class="btn sec" type="button" data-bk="save"${dis}>백업 파일로 저장</button><button class="btn sec" type="button" data-bk="open"${dis}>백업 불러오기</button></div>`;
  }
  return h + (BK.msg ? `<p class="hint" role="status">${esc(BK.msg)}</p>` : '');
}
function bkMount(sh) {
  const box = $('#bkBox', sh || el.sheet); if (!box) return;
  box.innerHTML = bkHTML();
  box.querySelectorAll('[data-bk]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.bk;
    if (k === 'save') bkSave(); else if (k === 'open') bkOpen(); else if (k === 'apply') bkApply(); else if (k === 'unlock') bkUnlock(); else { BK.pending = null; BK.locked = null; bkSet(''); }
  }));
}
function bkSet(m, busy) { BK.msg = m; BK.busy = !!busy; if (sheetOpen) bkMount(); }
function bkSave() {
  if (BK.busy) return;
  if (DEMO) return bkSet('예시 화면에서는 백업할 수 없어요. 예시를 닫은 뒤 해 주세요.');
  const pwEl = $('#bkPw', el.sheet), pw = pwEl ? pwEl.value : '';
  if (pw && pw.length < PW_MIN) { BK.weakOk = ''; bkSet(`비밀번호는 ${PW_MIN}글자 이상으로 해 주세요`); keepPw(pw); return; }
  /* 숫자만이면 막지는 않고 한 번 더 확인 (같은 비밀번호로 한 번 더 누르면 저장) */
  if (pw && /^\d+$/.test(pw) && BK.weakOk !== pw) { BK.weakOk = pw; bkSet('숫자만 쓴 비밀번호는 알아내기 쉬워요. 글자를 섞어 주세요. 그래도 쓰려면 "백업 파일로 저장"을 한 번 더 눌러 주세요.'); keepPw(pw); return; }
  BK.weakOk = '';
  flush();
  const d = new Date(), p = n => String(n).padStart(2, '0'), name = `${APP.name}-백업-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.json`;
  let data = null; try { data = localStorage.getItem(STORE); } catch (e) { /* 무시 */ }
  if (data == null) data = JSON.stringify(S);
  const head = { app: APP.name, repo: APP.repo, version: APP.version, at: d.toISOString() };
  const text = JSON.stringify(Object.assign({}, head, { ls: { [STORE]: data } }));
  const write = t => {
    if (NATIVE && NATIVE.backupSave) { bkSet('저장할 곳을 골라 주세요 (내 파일·드라이브 등)', true); NATIVE.backupSave(name, t); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); bkDone(true);
  };
  if (!pw) return write(text);
  bkSet('비밀번호로 잠근 백업 파일을 만드는 중이에요…', true);
  LOCK.seal(text, pw).then(o => write(JSON.stringify(Object.assign({}, head, { enc: 1, lock: o }))), () => bkDone(false));
}
function bkDone(ok, why) { if (ok) bakMark(); bkSet(ok ? '백업 파일을 저장했어요. 새 폰에서는 이 화면의 "백업 불러오기"로 넣으면 돼요.' : why === 'cancel' ? '' : '백업 파일을 저장하지 못했어요. 다시 해 주세요.'); }
function bkOpen() {
  if (BK.busy) return;
  BK.pending = null; BK.locked = null;
  if (NATIVE && NATIVE.backupOpen) { bkSet('백업 파일을 골라 주세요', true); NATIVE.backupOpen(); return; }
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,text/plain,application/octet-stream,.json'; inp.hidden = true; document.body.appendChild(inp);
  inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; inp.remove(); if (!f) return; if (f.size > BK_MAX) { bkOpenFail('big', f.size); return; } const r = new FileReader(); r.onload = () => bkOpened(String(r.result)); r.onerror = () => bkOpenFail('read'); r.readAsText(f); });
  inp.click();
}
/* 백업 파일을 골랐는데 못 읽음: 너무 큼(크기 모르면 -1) · 읽기 실패. 고르기를 취소한 경우(bkOpened(null))와 구분 */
const BK_MAX = 5 * 1024 * 1024;
function bkOpenFail(kind, bytes) {
  const b = +bytes || 0;
  if (kind === 'big') bkSet(`백업 파일이 너무 커요${b > 0 ? ` (${(b / 1048576).toFixed(1)}MB)` : ''}. ${BK_MAX / 1048576}MB까지 불러올 수 있어요.`);
  else bkSet('백업 파일을 읽지 못했어요. 다시 골라 주세요.');
}
function bkOpened(text) {
  if (text == null) { bkSet(''); return; }
  let o = null; try { o = JSON.parse(text); } catch (e) { o = null; }
  if (o && o.enc === 1 && o.lock && o.repo === APP.repo) { BK.locked = o; BK.pending = null; bkSet(''); return; }
  if (!o || !o.ls || typeof o.ls !== 'object') { bkSet(o && o.enc === 1 ? '다른 앱의 백업이에요. 가늠 백업 파일을 골라 주세요.' : '이 파일은 백업 파일이 아니에요.'); return; }
  if (o.repo !== APP.repo || typeof o.ls[STORE] !== 'string') { bkSet(`이 파일은 ${o.app ? `“${String(o.app).slice(0, 20)}” 앱의` : '다른 앱의'} 백업이에요. 가늠 백업 파일을 골라 주세요.`); return; }
  let m = null; try { m = JSON.parse(o.ls[STORE]); } catch (e) { m = null; }
  if (!m || typeof m !== 'object' || m.v !== 1) { bkSet('백업 파일 안의 기록이 비어 있거나 망가졌어요. 지금 기록은 그대로예요.'); return; }
  BK.pending = o; bkSet('');
}
function bkUnlock() {
  const o = BK.locked, inp = $('#bkUpw', el.sheet), pw = inp ? inp.value : '';
  if (!o) return;
  if (!pw) { bkSet('비밀번호를 넣어 주세요.'); return; }
  if (!LOCK.ok()) { bkSet('이 폰에서는 비밀번호가 걸린 백업을 열 수 없어요.'); return; }
  bkSet('여는 중이에요…', true);
  LOCK.open(o.lock, pw).then(plain => { BK.locked = null; bkOpened(plain); }, () => bkSet('비밀번호가 맞지 않아요. 백업할 때 넣은 비밀번호를 다시 넣어 주세요.'));
}
function bkApply() {
  const o = BK.pending; if (!o) return;
  let old = null; try { old = localStorage.getItem(STORE); } catch (e) { /* 무시 */ }
  try { localStorage.setItem(STORE, o.ls[STORE]); } catch (e) {
    try { if (old != null) localStorage.setItem(STORE, old); } catch (e2) { /* 무시 */ }
    BK.pending = null; bkSet('저장 공간이 부족해서 불러오지 못했어요. 지금 기록은 그대로예요.'); return;
  }
  DEMO = null;
  bkLock = true; bkSet('다 불러왔어요! 잠깐 뒤 다시 열려요.', true);
  setTimeout(() => { try { location.reload(); } catch (e) { /* 무시 */ } }, 700);
}
window.AppInfo = Object.assign(window.AppInfo || {}, { backupDone: (ok, why) => bkDone(!!ok, why), backupOpened: t => bkOpened(t), backupOpenFail: (k, b) => bkOpenFail(k, b) });

/* ───── 예시로 둘러보기: 저장하지 않는 예시 화면 (닫거나 다시 열면 원래대로) ───── */
function demoOn() {
  if (DEMO) return;
  flush();
  DEMO = clone(S);
  const t = Date.now();
  S.hist = [
    { e: '12900*3', r: 38700, t: t - 5e5 },
    { l: '부가세 포함', x: 43700, r: 48070, t: t - 4e5 },
    { l: 'N빵 ÷4', x: 87500, r: 21875, t: t - 3e5 },
    { l: '할인 30%', x: 59000, r: 41300, t: t - 2e5 },
    { e: '1500*12+3000', r: 21000, t: t - 1e5 }
  ];
  S.calc = { expr: '48070', done: true, prev: { l: '부가세 포함', x: 43700 } };
  S.fx = Object.assign({}, S.fx, { expr: '100', done: true, active: S.fx.list.includes('USD') ? 'USD' : S.fx.list[0] });
  S.fxHist = [{ a: 100, c: 'USD', t }, { a: 5000, c: 'JPY', t }];
  S.learned = Object.assign({}, S.learned, { '*1.1+3000': { n: 3, t } });
  S.tab = 'calc';
  $('#demoBar').hidden = false;
  histSig = ''; render();
}
function demoOff() {
  if (!DEMO) return;
  const keep = DEMO; DEMO = null;
  Object.keys(S).forEach(k => { delete S[k]; });
  Object.assign(S, keep);
  $('#demoBar').hidden = true;
  histSig = ''; stripSig = ''; render();
  toast('예시를 닫았어요');
}

/* ───── 계산 기록 찾기 ───── */
function sheetHistFind() {
  openSheet(`<div class="grab"></div>
    <div class="shead"><div><h2>계산 기록 찾기</h2><p class="hint">숫자나 이름을 띄어 써서 넣으면 모두 들어 있는 기록만 보여요 (예: 부가 43700). 누르면 그 결과를 계산기에 넣고, ×를 누르면 그 기록만 지워요.</p></div>${CLOSE}</div>
    <input class="qbox" id="hQ" type="search" placeholder="찾기" autocomplete="off" aria-label="계산 기록 찾기">
    <div id="hRes"></div>`, sh => {
    const q = $('#hQ', sh), box = $('#hRes', sh);
    const draw = () => {
      const v = q.value, list = [];
      for (let i = S.hist.length - 1; i >= 0 && list.length < 100; i--) if (qMatch(v, histText(S.hist[i]))) list.push(i);
      const day = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.getMonth() + 1}월 ${d.getDate()}일`; };
      box.innerHTML = list.length ? list.map(i => { const h = S.hist[i]; return `<div class="hlrow"><button class="hl" type="button" data-hi2="${i}">${h.e ? prettyExpr(h.e, true) : esc((h.x != null ? fmt(h.x) + ' → ' : '') + h.l)} <b>= ${esc(h.xs ? (h.xs[0] === '-' ? '−' : '') + groupNum(h.xs.replace(/^-/, '')) : fmt(h.l ? short2(h.r) : h.r))}</b><small>${day(h.t)}</small></button><button class="iconbtn" type="button" data-hx="${i}" aria-label="이 기록 지우기">${ICON.x}</button></div>`; }).join('')
        : `<p class="qnone">${S.hist.length ? '맞는 기록이 없어요. 다른 단어로 찾아 주세요.' : '아직 계산 기록이 없어요.'}</p>`;
    };
    q.addEventListener('input', draw);
    box.addEventListener('click', e => {
      const x = e.target.closest('[data-hx]');
      if (x) {
        const i = +x.dataset.hx, gone = S.hist[i]; if (!gone) return;
        const again = () => { const top = el.sheet.scrollTop; histSig = ''; changed(); if (box.isConnected) draw(); el.sheet.scrollTop = top; };
        S.hist.splice(i, 1); again();
        return toast('기록을 지웠어요', ['되돌리기', () => { S.hist.splice(Math.min(i, S.hist.length), 0, gone); again(); }]);
      }
      const b = e.target.closest('[data-hi2]'); if (!b) return;
      const h = S.hist[+b.dataset.hi2]; if (!h) return;
      closeSheet();
      S.tab = 'calc'; clearCur();
      S.calc.expr = h.xs || String(h.r); S.calc.done = true; S.calc.err = '';
      S.calc.prev = h.e ? { e: h.e } : { l: h.l, x: h.x };
      changed();
    });
    draw();
    setTimeout(() => q.focus(), 230);
  });
}

/* ───── 알림·복사 ───── */
let toastTimer = 0;
function toast(msg, action) {
  const t = el.toast;
  t.innerHTML = `<span>${esc(msg)}</span>` + (action ? `<button type="button">${esc(action[0])}</button>` : '');
  if (action) $('button', t).addEventListener('click', () => { hideToast(); action[1](); });
  t.classList.toggle('over', sheetOpen); // 창이 열려 있으면 창 위에 보이게
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add('on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, action ? 4200 : 2000);
}
function hideToast() {
  el.toast.classList.remove('on');
  setTimeout(() => { if (!el.toast.classList.contains('on')) el.toast.hidden = true; }, 200);
}
function copyText(text, msg) {
  const ok = () => toast(msg || `${fmt(+text)} 복사했어요`);
  if (NATIVE && NATIVE.copy) { try { NATIVE.copy(String(text)); return ok(); } catch (e) { /* 아래 방법으로 */ } }
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'offscreen';
    document.body.appendChild(ta); ta.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch (e) { done = false; }
    ta.remove();
    if (done) ok(); else toast('이 화면에서는 복사가 안 돼요');
  };
  try { navigator.clipboard.writeText(text).then(ok, fallback); } catch (e) { fallback(); }
}

/* ───── 인터넷: 환율 받기 · 새 버전 확인 ───── */
const fxWait = {};
let fxSeq = 0;
window.__fetchDone = (id, text) => { const w = fxWait[id]; if (!w) return; delete fxWait[id]; try { if (text == null) throw new Error('fail'); w.res(JSON.parse(text)); } catch (e) { w.rej(e); } };
function fetchJSON(url, ms) {
  if (NATIVE && NATIVE.fetchAsync) return new Promise((res, rej) => { const id = 'f' + (++fxSeq); fxWait[id] = { res, rej }; NATIVE.fetchAsync(id, url); setTimeout(() => window.__fetchDone(id, null), (ms || 7000) + 3000); });
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), ms || 7000) : 0;
  return fetch(url, { cache: 'no-store', credentials: 'omit', signal: ctl ? ctl.signal : undefined })
    .then(r => { clearTimeout(timer); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .catch(e => { clearTimeout(timer); throw e; });
}
async function refreshRates(manual) {
  if (APP.preview) { if (manual) toast('미리보기에서는 저장된 환율로 계산해요. 앱에서는 자동으로 새 환율을 받아요'); return; }
  if (fxBusy) return;
  fxBusy = true;
  if (S.tab === 'fx') renderFxStatus();
  let ok = false;
  for (const src of RATE_SOURCES) {
    try {
      const d = src.read(await fetchJSON(src.url, 7000));
      if (d && d.r && d.r.KRW > 0 && d.r.EUR > 0) {
        const r = Object.assign({}, S.rates.r);
        Object.keys(d.r).forEach(k => { const v = +d.r[k]; if (hasOwn(CUR, k) && v > 0 && isFinite(v)) r[k] = v; });
        r.USD = 1;
        S.rates = { r, at: d.at || Date.now(), src: src.id, got: Date.now() };
        ok = true;
        break;
      }
    } catch (e) { /* 다음 곳에서 시도 */ }
  }
  fxBusy = false;
  if (ok) save();
  render();
  if (manual) toast(ok ? '최신 환율로 바꿨어요' : '지금은 새 환율을 못 받았어요. 저장된 환율로 계산해요');
}
let lastTry = 0;
function autoRefresh() {
  if (APP.preview || Date.now() - (S.rates.got || 0) < 3 * 3600e3 || Date.now() - lastTry < 10 * 60e3) return;
  lastTry = Date.now();
  refreshRates(false);
}
/* ───── 이벤트 ───── */
let holdTimer = 0, held = false;
el.keys.addEventListener('pointerdown', e => {
  if (!e.target.closest('[data-k="BS"]')) return;
  held = false;
  holdTimer = setTimeout(() => { held = true; press('AC'); }, 480);
});
['pointerup', 'pointerleave', 'pointercancel'].forEach(t => el.keys.addEventListener(t, () => clearTimeout(holdTimer)));
el.keys.addEventListener('contextmenu', e => e.preventDefault());
el.keys.addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (!b) return;
  if (b.dataset.k === 'BS' && held) { held = false; return; }
  press(b.dataset.k);
});
el.strip.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) chipTap(b); });
$('#parbtn').addEventListener('click', () => press('()'));
el.tabs.addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) setTab(b.dataset.tab);
  else if (e.target.closest('#ver')) sheetVersion();
});
/* 계산 기록을 꾹 누르면 그 계산을 프리셋으로 (앞 숫자는 □ = 그때그때 넣는 숫자) */
let hHold = 0, hHeld = false;
el.vCalc.addEventListener('pointerdown', e => {
  const hr = e.target.closest('[data-hi]'); if (!hr) return;
  hHeld = false; clearTimeout(hHold);
  hHold = setTimeout(() => {
    const h = S.hist[+hr.dataset.hi]; if (!h || !h.e) return;
    const m = LEARN_RE.exec(h.e);
    let seed = null;
    if (m) { try { compile('□' + m[2]); seed = { e: h.e, tail: m[2] }; } catch (er) { seed = null; } }
    hHeld = true;
    if (!seed) { toast('숫자로 시작하는 계산만 계산식으로 만들 수 있어요'); return; }
    try { navigator.vibrate && navigator.vibrate(15); } catch (er) { /* 무시 */ }
    sheetPresetEdit(null, seed);
  }, 520);
});
['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(t => el.vCalc.addEventListener(t, ev => { if (t !== 'pointermove' || Math.abs(ev.movementY) > 6) clearTimeout(hHold); }));
el.vCalc.addEventListener('contextmenu', e => { if (e.target.closest('[data-hi]')) e.preventDefault(); });
el.vCalc.addEventListener('click', e => {
  const t = e.target;
  const hr = t.closest('[data-hi]');
  if (hr && hHeld) { hHeld = false; return; }
  if (hr) {
    const h = S.hist[+hr.dataset.hi];
    if (!h) return;
    const c = S.calc, r = h.xs || String(h.r);
    clearCur();
    if (!c.done && /[+\-*/(]$/.test(c.expr)) { c.expr += r; S.calc.err = ''; }
    else { c.expr = r; c.done = true; c.prev = h.e ? { e: h.e } : { l: h.l, x: h.x }; }
    return changed();
  }
  if (t.closest('[data-act="demo"]')) return demoOn();
  if (t.closest('[data-act="hfind"]')) return sheetHistFind();
  const hc = t.closest('[data-act="hclear"]');
  if (hc) {
    if (!hc.classList.contains('armed')) {
      hc.classList.add('armed'); hc.textContent = '한 번 더 누르면 지워요';
      setTimeout(() => { if (hc.isConnected) { hc.classList.remove('armed'); hc.textContent = '기록 지우기'; } }, 3000);
      return;
    }
    const keepH = S.hist.slice(); S.hist = []; changed();
    return toast('계산 기록을 지웠어요', ['되돌리기', () => { S.hist = keepH; changed(); }]);
  }
  /* 결과 위의 식을 누르면 다시 불러와 고치기 */
  if (t.closest('#prevline') && S.calc.done && S.calc.prev && S.calc.prev.e) {
    const c = S.calc;
    c.expr = c.prev.e; c.done = false; c.prev = null; c.err = ''; clearCur();
    changed();
    return toast('식을 다시 불러왔어요. 고칠 숫자를 눌러 주세요');
  }
  /* 입력 중인 식의 숫자를 누르면 그 숫자를 고른다 */
  const tk = t.closest('#expr [data-a]');
  if (tk && !S.calc.done) {
    const c = S.calc, a = +tk.dataset.a, b = +tk.dataset.b;
    if (tk.classList.contains('tn') && !(c.sel && c.sel[0] === a)) { c.sel = [a, b]; c.cur = null; }
    else { c.sel = null; c.cur = b >= c.expr.length ? null : b; }
    return renderCalc();
  }
  if (t.closest('#expr') && !S.calc.done && (S.calc.sel || S.calc.cur != null)) { clearCur(); return renderCalc(); }
  if (t.closest('[data-act="cx"]')) return sheetCx();
  if (t.closest('[data-act="cxswap"]')) { const c = S.cx, f = c.from; c.from = c.to; c.to = f; return changed(); }
  if (t.closest('#expr') && S.calc.done) { const v = edValue(S.calc); if (v != null) copyText(Math.abs(v) >= 1e15 && /^-?\d+(\.\d+)?$/.test(S.calc.expr) ? S.calc.expr : String(S.calc.prev && S.calc.prev.l ? short2(v) : v)); }
});
el.fxlist.addEventListener('click', e => {
  if (e.target.closest('[data-act="cur"]')) return sheetCurrencies();
  if (e.target.closest('[data-act="curOrder"]')) return sheetOrder('cur');
  if (e.target.closest('[data-act="myRate"]')) return sheetMyRate();
  if (e.target.closest('[data-act="bgList"]')) return sheetSpent();
  if (e.target.closest('[data-act="bgOn"]') || e.target.closest('[data-act="bgEdit"]')) return sheetBudget();
  if (e.target.closest('[data-act="bgAdd"]')) return bgAddCurrent();
  const fc = e.target.closest('[data-act="fhclear"]');
  if (fc) {
    if (!fc.classList.contains('armed')) {
      fc.classList.add('armed'); fc.textContent = '한 번 더 누르면 지워요';
      setTimeout(() => { if (fc.isConnected) { fc.classList.remove('armed'); fc.textContent = '지우기'; } }, 3000);
      return;
    }
    const keep = S.fxHist.slice(); S.fxHist = []; changed();
    return toast('최근 환산을 지웠어요', ['되돌리기', () => { S.fxHist = keep; changed(); }]);
  }
  const fh = e.target.closest('[data-fh]');
  if (fh) {
    const h = S.fxHist[+fh.dataset.fh]; if (!h) return;
    if (!S.fx.list.includes(h.c)) S.fx.list.push(h.c);
    S.fx.active = h.c; S.fx.expr = String(h.a); S.fx.done = true;
    return changed();
  }
  if (e.target.closest('a')) return;
  const r = e.target.closest('.fxrow');
  if (r) fxSelect(r.dataset.code);
});
el.fxlist.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('fxrow')) { e.preventDefault(); fxSelect(e.target.dataset.code); }
});
el.fxRefresh.addEventListener('click', () => refreshRates(true));
$('#fxCopy').addEventListener('click', () => { const t = fxText(); if (t) { fxRemember(); copyText(t, '복사했어요 · ' + t); } else toast('금액을 먼저 넣어 주세요'); });
el.pQ.addEventListener('input', () => renderPresets());
el.strip.addEventListener('scroll', stripMore, { passive: true });
window.addEventListener('resize', () => { stripMore(); fit(); });
$('#demoOff').addEventListener('click', demoOff);
el.fxAdd.addEventListener('click', () => sheetCurrencies());
el.newPreset.addEventListener('click', () => sheetPresetEdit(null));
$('#pOrder').addEventListener('click', () => sheetOrder('pin'));
el.plist.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act, p = S.presets.find(q => q.id === b.dataset.pid);
  if (act === 'pcalc' && p) sheetPresetCalc(p);
  else if (act === 'pin' && p) { p.pin = !p.pin; changed(); toast(p.pin ? '계산기 칩에 보여요' : '칩에서 뺐어요'); }
  else if (act === 'pedit' && p) sheetPresetEdit(p);
  else if (act === 'pshare' && p) sharePreset(p);
  else if (act === 'pack') { const k = PACKS.find(x => x.id === b.dataset.pk); if (k) sheetPack(k); }
  else if (act === 'import') sheetImport('');
  else if (act === 'keep') keepLearned(b.dataset.k);
  else if (act === 'hide') { const L = S.learned[b.dataset.k]; if (L) { L.hide = true; changed(); toast('숨겼어요', ['되돌리기', () => { delete L.hide; changed(); }]); } }
  else if (act === 'restore') { BUILTIN.forEach(bp => { if (!S.presets.find(q => q.id === bp.id)) S.presets.push(clone(bp)); }); changed(); toast('기본 계산식을 다시 넣었어요'); }
});
// 적은 내용이 있을 때 × 나 뒤로 가기로 닫으면 저장할지 묻기 (모든 앱 같은 방식)
function typedIn(t) { return !!(t && t.matches && t.matches('textarea, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=search]):not([type=file]):not([type=color])')); }
// 묻지 않고 저장했을 때 잠깐 보여 주고, '다시 묻기'로 되돌릴 수 있게
function leaveNote(box) {
  // 저장이 안 됐으면(날짜를 안 넣었을 때 등) 창이 그대로 있으니 알리지 않아요
  setTimeout(function () { if (box && box.isConnected && box.offsetWidth && !box.closest('[hidden]')) return; showLeaveNote(); }, 260);
}
function showLeaveNote() {
  var old = document.querySelector('.leave-note'); if (old) old.remove();
  var n = document.createElement('div'); n.className = 'leave-note'; n.setAttribute('role', 'status');
  var t = document.createElement('span'); t.textContent = '닫으면서 저장했어요'; n.appendChild(t);
  var b = document.createElement('button'); b.type = 'button'; b.textContent = '다시 묻기';
  b.onclick = function () { try { localStorage.removeItem('leave-auto-save:ganeum'); } catch (e) { /* 무시 */ } t.textContent = '다음부터 다시 물어볼게요'; b.remove(); setTimeout(function () { n.remove(); }, 1800); };
  n.appendChild(b); document.body.appendChild(n);
  setTimeout(function () { if (n.parentNode) n.remove(); }, 5000);
}
function askLeave(box, doClose, again) {
  if (!box) { doClose(); return; }
  var old = box.querySelector('.leave-ask'); if (old) { old.remove(); return; }
  var cands = [];
  Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
    var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
    if (!b.disabled && (b.hasAttribute('data-save') || (b.offsetWidth >= box.offsetWidth * 0.4 && t.length <= 14 && /(저장|등록|추가|넣기|만들기|고치기)/.test(t)))) cands.push(b); // 아래쪽 큰 저장 버튼 ('번역해서 넣기'처럼 앞에 말이 붙어도 찾아요)
  });
  var marked = cands.filter(function (b) { return b.hasAttribute('data-save'); }); if (marked.length === 1) cands = marked;
  var save = cands.length === 1 ? cands[0] : null; // 큰 저장 버튼이 딱 하나일 때만 (헷갈리면 묻지 않고 닫아요)
  if (!save) { doClose(); return; } // 저장 버튼이 없는 창(설정 등)은 바로 저장되니 묻지 않아요
  var auto = false; try { auto = localStorage.getItem('leave-auto-save:ganeum') === '1'; } catch (e) { /* 무시 */ }
  if (auto && !again) { save.click(); leaveNote(box); setTimeout(function () { if (sheetOpen && sheetDirty && box.isConnected) askLeave(box, doClose, true); }, 260); return; } // '다음부터 묻지 않고 저장'을 고른 경우. 저장이 안 되면 다시 물어봐요
  var w = document.createElement('div'); w.className = 'leave-ask'; w.setAttribute('role', 'alertdialog');
  var p = document.createElement('p'); p.textContent = '적은 내용이 있어요. 저장할까요?'; w.appendChild(p);
  var row = document.createElement('div'); row.className = 'leave-row'; w.appendChild(row);
  var add = function (txt, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.className = cls; b.onclick = function (e) { e.stopPropagation(); w.remove(); fn(); }; row.appendChild(b); return b; };
  add('계속 적기', 'la-keep', function () {});
  add('저장 안 함', 'la-drop', doClose);
  add('저장', 'la-save', function () { save.click(); });
  var never = document.createElement('button'); never.type = 'button'; never.className = 'la-never'; never.textContent = '다음부터 묻지 않고 바로 저장';
  never.onclick = function (e) { e.stopPropagation(); try { localStorage.setItem('leave-auto-save:ganeum', '1'); } catch (er) { /* 무시 */ } w.remove(); save.click(); leaveNote(box); };
  w.appendChild(never);
  box.appendChild(w);
  try { w.scrollIntoView({ block: 'end' }); row.lastChild.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
}
function leaveCheck() { if (!sheetOpen || !sheetDirty) return false; askLeave(el.sheet.firstElementChild || el.sheet, closeSheet); return true; }
el.sheetWrap.addEventListener('input', e => { if (typedIn(e.target) && !e.target.closest('[data-nosave], #bkBox')) sheetDirty = true; });
el.sheetWrap.addEventListener('click', e => { const c = e.target.closest('[data-act="close"]'); if (!c) return; if (sheetDirty && !c.classList.contains('scrim') && leaveCheck()) return; if (sheetDirty && c.classList.contains('scrim')) { toast('입력한 내용이 있어요. 닫으려면 × 버튼을 눌러 주세요'); return; } closeSheet(); });
document.addEventListener('keydown', e => {
  if (sheetOpen) { if (e.key === 'Escape' && !leaveCheck()) closeSheet(); return; }
  const tg = e.target;
  if (tg && tg.closest && tg.closest('input, textarea')) return;
  if (e.metaKey || e.ctrlKey || e.altKey || S.tab === 'preset') return;
  if ((e.key === 'Enter' || e.key === ' ') && tg && tg.closest && tg.closest('button, [role="button"]')) return;
  let k = e.key;
  if ((k === 'ArrowLeft' || k === 'ArrowRight') && S.tab === 'calc' && !S.calc.done && S.calc.expr) {
    const c = S.calc, L = k === 'ArrowLeft';
    let p = c.sel ? (L ? c.sel[0] : c.sel[1]) : (c.cur == null ? c.expr.length : c.cur);
    p = Math.max(0, Math.min(c.expr.length, p + (L ? -1 : 1)));
    c.sel = null; c.cur = p >= c.expr.length ? null : p;
    e.preventDefault();
    return renderCalc();
  }
  if (k === 'Enter') k = '='; else if (k === 'Backspace') k = 'BS'; else if (k === 'Escape' || k === 'Delete') k = 'AC'; else if (k === 'x' || k === 'X') k = '*';
  if (/^\d$/.test(k) || ['+', '-', '*', '/', '%', '.', '=', 'BS', 'AC', '(', ')'].includes(k)) {
    e.preventDefault();
    press(k);
    const b = el.keys.querySelector(`[data-k="${k}"]`);
    if (b) { b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); }
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { if (S.tab === 'fx') fxRemember(); flush(); }
  else { autoRefresh(); autoUpdateCheck(); }
});
window.addEventListener('pagehide', flush);

/* ───── 시작 ───── */
render();
if (loadBad) setTimeout(() => toast('저장된 기록을 읽지 못해 새로 시작했어요. 백업 파일이 있으면 불러와 주세요', ['백업', sheetVersion]), 600);
setTimeout(() => { autoRefresh(); autoUpdateCheck(); if (S.tab === 'fx' || !S.tz) tzCurrency(); }, 400);
if (INAPP) { let w = 0; try { w = +localStorage.getItem(UPD_KEY) || 0; } catch (e) { /* 무시 */ } updWait(false); if (w && Date.now() - w < 600e3) setTimeout(() => window.AppInfo.updStart(), 700); }
})();
/* DRAFTKEEP v1 — 적던 글 남겨 두기: 앱이 꺼져도 적던 글을 폰 안에만 남겨 두었다가, 같은 칸을 다시 열면 이어서 써요 */
(function () {
  'use strict';
  var KEY = '__drafts_v1:ganeum', MAXAGE = 3 * 864e5, MAXLEN = 5000;
  var SKIP = /pw|pass|비밀|계좌|acc|card|카드|bank|은행|예금주|holder|search|검색|^q$|find|otp|pin/i;
  var store = {}, pending = {}, live = {}, timer = null, tick = null, mo = null;
  function load() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  }
  function save() {
    var o = {}, k;
    for (k in pending) o[k] = pending[k];
    for (k in live) o[k] = live[k];
    try { if (Object.keys(o).length) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY); } catch (e) {}
  }
  function keyOf(el) {
    if (!el || el.disabled || el.readOnly || el.hasAttribute('data-nodraft')) return '';
    var tag = el.tagName;
    if (tag === 'INPUT') { var t = (el.getAttribute('type') || 'text').toLowerCase(); if (t !== 'text') return ''; }
    else if (tag !== 'TEXTAREA') return '';
    var k = el.id || el.getAttribute('name') || el.getAttribute('placeholder') || '';
    if (!k || SKIP.test(k) || SKIP.test(el.getAttribute('placeholder') || '') || /one-time|cc-/.test(el.getAttribute('autocomplete') || '')) return '';
    return k.slice(0, 80);
  }
  function find(k) {
    var el = document.getElementById(k);
    if (el && keyOf(el) === k) return el;
    var all = document.querySelectorAll('textarea,input'), i;
    for (i = 0; i < all.length; i++) if (keyOf(all[i]) === k) return all[i];
    return null;
  }
  // 저장했거나 창을 닫아서 칸이 사라지면/비면 남긴 글도 지워요
  function sync() {
    var ch = false, k, el;
    for (k in live) {
      el = find(k);
      if (!el || !el.value.trim() || !el.getClientRects().length) { delete live[k]; ch = true; } // 창이 닫혀 칸이 숨겨져도 지워요
      else if (el.value !== live[k].v) { live[k] = { v: el.value.slice(0, MAXLEN), t: Date.now() }; ch = true; }
    }
    if (ch) save();
    if (!Object.keys(live).length && tick) { clearInterval(tick); tick = null; }
  }
  function later() { clearTimeout(timer); timer = setTimeout(sync, 400); }
  function onInput(e) {
    var el = e.target, k = keyOf(el);
    if (!k) return;
    if (el.value.trim().length < 2) delete live[k];
    else live[k] = { v: el.value.slice(0, MAXLEN), t: Date.now() };
    delete pending[k];
    save();
    if (!tick) tick = setInterval(sync, 2000);
  }
  var tw = null;
  function toast(msg, btn, fn) {
    if (tw && tw.parentNode) tw.parentNode.removeChild(tw);
    tw = document.createElement('div');
    tw.setAttribute('role', 'status');
    tw.style.cssText = 'position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;width:min(92vw,420px);max-width:min(92vw,420px);box-sizing:border-box;padding:10px 12px 10px 14px;border-radius:14px;background:rgba(32,32,36,.94);color:#fff;font:14px/1.45 NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25)';
    var sp = document.createElement('span'); sp.textContent = msg; sp.style.flex = '1'; tw.appendChild(sp);
    if (btn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = btn;
      b.style.cssText = 'flex:none;border:0;border-radius:10px;padding:8px 12px;background:rgba(255,255,255,.16);color:#fff;font:inherit;font-weight:700;min-height:36px';
      b.onclick = function () { fn(); if (tw && tw.parentNode) tw.parentNode.removeChild(tw); };
      tw.appendChild(b);
    }
    var me = tw;
    (document.body || document.documentElement).appendChild(tw);
    setTimeout(function () { if (me.parentNode) me.parentNode.removeChild(me); }, 6000);
  }
  function restoreIn(root) {
    var ks = Object.keys(pending), i, el, k, n = 0, last = null;
    for (i = 0; i < ks.length; i++) {
      k = ks[i]; el = find(k);
      if (!el || !(root === document || root.contains(el))) continue;
      if (el.value) { continue; }
      el.value = pending[k].v; live[k] = pending[k]; delete pending[k]; n++; last = el;
      try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    }
    if (n) {
      save(); if (!tick) tick = setInterval(sync, 2000);
      var t = last;
      toast('📝 앱이 꺼지기 전에 적던 글을 이어서 불러왔어요', '지우기', function () {
        t.value = ''; try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
        var kk = keyOf(t); delete live[kk]; save();
      });
    }
    if (!Object.keys(pending).length && mo) { mo.disconnect(); mo = null; }
  }
  function start() {
    store = load();
    var now = Date.now(), k;
    for (k in store) if (store[k] && typeof store[k].v === 'string' && now - (store[k].t || 0) < MAXAGE) pending[k] = store[k];
    save();
    document.addEventListener('input', onInput, true);
    document.addEventListener('click', later, true);
    window.addEventListener('popstate', later);
    document.addEventListener('visibilitychange', function () { if (document.hidden) sync(); });
    window.addEventListener('pagehide', sync);
    if (!Object.keys(pending).length) return;
    setTimeout(function () {
      restoreIn(document);
      if (!Object.keys(pending).length) return;
      var first = pending[Object.keys(pending)[0]].v.replace(/\s+/g, ' ');
      toast('📝 적던 글이 남아 있어요: "' + (first.length > 14 ? first.slice(0, 14) + '…' : first) + '" 같은 칸을 다시 열면 이어서 써요', '버리기', function () { pending = {}; save(); if (mo) { mo.disconnect(); mo = null; } });
      if (window.MutationObserver) {
        mo = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { setTimeout(function () { restoreIn(document); }, 60); return; } });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    }, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

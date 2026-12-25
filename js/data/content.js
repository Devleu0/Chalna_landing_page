// 페이지의 문구·목록 데이터. 내용만 바꿀 때는 이 파일만 수정한다.

export const flow = [
  { title: '찰나', body: '버튼을 누르면 세상이 느려집니다' },
  { title: '잔상', body: '적의 다음 공격이 먼저 보입니다' },
  { title: '쳐내기', body: '닿기 직전에 칼날을 대면 틈이 열립니다' },
  { title: '칼자국', body: '느려진 시간 속에서 적 위에 칼을 긋습니다' },
  { title: '일섬', body: '찰나를 놓는 순간 한꺼번에 벱니다' },
];

export const rules = [
  { mark: '絶', title: '가불기', body: '평소에는 쳐낼 수 없는 공격. 주홍 絶 글자와 경고음이 알려 주며, 찰나 중에만 쳐낼 수 있습니다.' },
  { mark: '矢', title: '화살', body: '휘두르는 칼날에 닿으면 베고, 대고 있으면 튕겨 냅니다. 튕긴 화살은 다른 적을 맞힙니다.' },
  { mark: '氣', title: '찰나 게이지', body: '저절로 차지 않습니다. 쳐내기, 화살 베기, 여러 적을 벤 일섬, 회복 아이템으로 채웁니다.' },
];

// file: assets/video/<file>.mp4 와 .jpg
export const videos = [
  { file: 'fist', title: '근접 전투', caption: '활을 잃거나 맨손인 적은 다가와 주먹으로 싸웁니다.' },
  { file: 'arrow', title: '화살 쳐내기', caption: '늘어선 궁수의 화살을 느려진 시간 속에서 베고 튕겨 냅니다.' },
  { file: 'gate', title: '돌파와 지름길', caption: '적을 뚫고 빗장을 베어 지름길 문을 엽니다.' },
  { file: 'stealth', title: '잠입과 두루미', caption: '대숲 사이를 지나며 성장 물건을 찾고, 두루미가 날아오릅니다.' },
];

export const stages = [
  { img: 'sense', title: '1. 고을', body: '칼잡이, 가드 칼잡이, 활잡이를 상대하며 조작을 익힙니다. 쉼터와 성장 물건, 빗장 문 지름길이 있습니다.' },
  { img: 'assassin', title: '2. 옛 사당', body: '뒤뜰로 드는 문 너머에 자객이 있습니다. 알아채는 순간 안개벽이 올라 문을 막습니다.' },
  { img: 'menu', title: '쉼터와 준비', body: '쉬면 체력과 게이지가 차고 적이 되살아납니다. 회복 아이템을 체력용과 게이지용으로 나눠 담으세요.' },
];

export const enemies = [
  { name: '칼잡이', body: '기본 베기와 찌르기' },
  { name: '가드 칼잡이', body: '그냥 베면 막힘. 쳐내서 틈을 열어야 함' },
  { name: '활잡이', body: '활을 베면 부러지고 주먹으로 덤벼 옴' },
  { name: '정예', body: '적도 찰나를 사용' },
  { name: '자객', body: '연격, 가불기, 발차기를 쓰는 보스' },
];

export const gallery = [
  { img: 'title', caption: '타이틀' },
  { img: 'chalna', caption: '찰나 돌입' },
  { img: 'afterimage', caption: '예지 잔상' },
  { img: 'marking', caption: '칼자국' },
  { img: 'guard', caption: '가드 칼잡이' },
  { img: 'ink', caption: '먹 번짐 효과' },
];

export const controls = {
  pc: {
    label: 'PC',
    rows: [
      ['이동 · 달리기', 'WASD · Space'],
      ['시점 · 락온', '마우스 · 휠 클릭'],
      ['베기', '락온 중 마우스를 적 위로 빠르게 긋기'],
      ['쳐내기', '적 칼이 닿기 직전 오른쪽 클릭'],
      ['찰나 · 일섬', '왼쪽 Shift 누른 채 긋고, 놓기'],
      ['아이템', '휠로 고르고 R 로 사용'],
      ['상호작용 · 메뉴', 'E · Esc'],
    ],
  },
  vr: {
    label: 'VR',
    rows: [
      ['베기', '오른손 컨트롤러를 빠르게 휘두르기'],
      ['쳐내기', '적 칼이 닿기 직전에 휘두르기 (버튼 없음)'],
      ['찰나', '오른손 쥐기 버튼 누르고 있기'],
      ['이동 · 돌기', '왼손 스틱 · 오른손 스틱 좌우(45도)'],
      ['아이템', '왼손을 몸의 아이템 자리에 대고 쥐기'],
      ['상호작용 · 메뉴', '트리거 또는 A · 왼손 메뉴 버튼'],
    ],
  },
};

export const spec = [
  ['장르', '1인칭 감속 검술 액션'],
  ['플랫폼', 'PC (키보드·마우스) / VR (OpenXR)'],
  ['엔진', 'Unity 2022.3 · URP · C#'],
  ['구성', '무대 2곳, 보스전, 도입·회상·엔딩 연출'],
  ['개발 상태', 'VR 사용 경험은 다듬는 중'],
];

export const credits = [
  ['배경·의상·두루미', '국가유산청 3D 에셋', '무료 공개'],
  ['전통 소품', '한국문화정보원(KCISA)', '무료 공개'],
  ['동작', 'Quaternius Universal Animation Library 1·2', 'CC0'],
  ['동작', 'Mixamo (Adobe)', 'Mixamo 약관'],
  ['동작', 'Kevin Iglesias, EEJANAI (Unity Asset Store)', '무료 에셋'],
  ['글꼴', 'Noto Sans KR, 나눔손글씨 붓', 'OFL 1.1'],
  ['소리', 'The Sound Rack, Archery Sound Pack', 'CC BY 4.0'],
  ['배경음', 'Yoiyami, IgnasD, Wolfgang_', 'CC0'],
  ['효과음', 'StarNinjas, artisticdude, qubodup, remaxim, HaelDB, bart, Ben Jaszczak, Brian Nelson, Thimras, Kenney, Kodack', 'CC0'],
];

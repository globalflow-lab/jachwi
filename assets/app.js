/* 자취응급실 — 자취생 생활불편 TOP 10 + 1초 공감 + 해결템
   2026-12-16 / 글로벌플로우. 서버 없이 브라우저 localStorage에만 저장합니다. */
(function () {
  'use strict';

  var THRESHOLD = 1000;
  var LS_MINE = 'jachwi.mine.v1';
  var LS_REPORTS = 'jachwi.reports.v1';
  var CATS = ['전체', '청소·위생', '습기·곰팡이', '벌레', '살림·정리', '소음', '돈'];
  var REPORT_CATS = ['청소·위생', '습기·곰팡이', '벌레', '살림·정리', '소음', '돈'];

  var BASE_ITEMS = [
    {
      id: 'drain', cat: '청소·위생', emoji: '🚿', base: 1482,
      title: '배수구 냄새 · 머리카락',
      line: '샤워 끝나고 나면 욕실에서 하수구 냄새가 올라오고, 머리카락은 안 걸러져요.',
      tips: [
        '배수구 뚜껑을 열면 트랩에 머리카락이 뭉쳐 있어요. 일주일에 한 번 장갑 끼고 걷어내는 것만으로 냄새 8할이 사라집니다.',
        '트랩에 베이킹소다 반 컵을 붓고 식초 한 컵을 부어 20분 두었다가 60도 정도 따뜻한 물로 헹구세요. 끓는 물은 PVC 배관을 변형시킵니다.',
        '냄새가 계속 올라오면 U자 트랩에 물이 말랐거나 트랩이 없는 구조예요. 실리콘 역류 방지 트랩을 끼우면 냄새와 벌레가 같이 막힙니다.'
      ],
      sols: [
        { label: '배수구 거름망', q: '스테인리스 배수구 거름망', href: 'https://link.coupang.com/a/jvtJ4mYunA' },
        { label: '역류 방지 트랩', q: '실리콘 배수구 역류방지 트랩', href: 'https://link.coupang.com/a/jvtO5cSY6m' },
        { label: '배수구 클리너', q: '배수구 클리너', href: 'https://link.coupang.com/a/jvtQrjRIn6' }
      ]
    },
    {
      id: 'mold', cat: '습기·곰팡이', emoji: '💧', base: 1207,
      title: '겨울 결로 · 창틀 곰팡이',
      line: '아침에 창문 물기가 뚝뚝 떨어지고, 창틀 실리콘엔 검은 점이 생겼어요.',
      tips: [
        '자고 일어나 10분만 맞통풍으로 환기하세요. 난방을 끄고 하면 결로가 더 빨리 마릅니다.',
        '창틀 물기는 극세사 타월을 잘라 대어두면 흘러내리지 않아요. 아침에 한 번 짜서 널면 끝입니다.',
        '이미 생긴 곰팡이는 락스를 물과 1대1로 희석해 10분 두었다가 닦아내세요. 문지르면 포자가 퍼지니 적셔서 두고 닦는 게 포인트. 실리콘 곰팡이는 락스 젤이 낫습니다.'
      ],
      sols: [
        { label: '원룸 제습기', q: '원룸 제습기 4L', href: 'https://link.coupang.com/a/jvtR6EFBFQ' },
        { label: '실리콘 곰팡이 제거제', q: '실리콘 곰팡이 제거 젤', href: 'https://link.coupang.com/a/jvtToBSjgy' },
        { label: '결로 방지 필름', q: '창문 결로 방지 단열 필름', href: 'https://link.coupang.com/a/jvtVpNfBh6' }
      ]
    },
    {
      id: 'bugs', cat: '벌레', emoji: '🪳', base: 999,
      title: '현관 · 싱크대 벌레 유입',
      line: '밤에 현관 불 켜면 바퀴벌레, 싱크대 아래엔 개미랑 초파리가 줄 서 있어요.',
      tips: [
        '현관문 아래는 보통 5~10mm가 비어 있어요. 문풍지와 도어 틈새막이로 1차 차단하면 절반은 안 들어옵니다.',
        '싱크대 아래 배관이 지나가는 구멍은 배관 틈새 커버나 철수세미로 막으세요. 망치나 공구 없이 됩니다.',
        '바퀴벌레는 분무형보다 먹이형 독먹이가 개체 수를 줄이는 데 낫습니다. 세탁기 뒤·싱크대 모서리·신발장 안쪽에 점 찍듯 두세요.'
      ],
      sols: [
        { label: '도어 틈새막이', q: '현관문 도어 틈새막이', href: 'https://link.coupang.com/a/jvtWGZqB7A' },
        { label: '초파리·날벌레 트랩', q: '초파리 트랩', href: 'https://link.coupang.com/a/jvt3eIpRuu' },
        { label: '배관 틈새 커버', q: '싱크대 배관 틈새 커버', href: 'https://link.coupang.com/a/jvt4DskTxk' }
      ]
    },
    {
      id: 'recycle', cat: '살림·정리', emoji: '📦', base: 742,
      title: '택배 · 분리수거',
      line: '경비실엔 택배가 쌓이고, 분리수거 날을 놓쳐서 현관에 박스 산이 쌓였어요.',
      tips: [
        '택배 상자는 테이프만 떼고 눕혀서 접으면 부피가 5분의 1로 줄어요. 현관에 세워두면 그대로 자리를 먹습니다.',
        '분리수거 요일은 폰 캘린더에 매주 반복으로 넣고 전날 밤 알림을 걸어두세요. 다음 날 아침 박스 산을 안 보게 됩니다.',
        '아이스팩·스티로폼·우유팩은 일반 재활용이 아니라 마트 수거함이나 주민센터로 가야 해요. 이 세 가지만 따로 모아두면 헛걸음이 확 줄어요.'
      ],
      sols: [
        { label: '접이식 분리수거함', q: '접이식 분리수거함 3단', href: 'https://link.coupang.com/a/jvt5QXDuHk' },
        { label: '안전 상자 커터', q: '택배 상자 안전 커터', href: 'https://link.coupang.com/a/jvt6Q5H35o' }
      ]
    },
    {
      id: 'fridge', cat: '살림·정리', emoji: '🥬', base: 1344,
      title: '냉장고 자투리 식재료',
      line: '대파 반 단, 계란 두 개, 남은 김치. 사는 것보다 버리는 게 많아요.',
      tips: [
        '채소는 키친타월로 감싸 지퍼백에 넣으면 일주일은 더 갑니다. 대파·쪽파는 씻어서 잘라 냉동하면 3주는 써요.',
        '일요일 저녁 냉장고 문을 열고 이번 주에 무조건 먹을 것 3개만 정해 눈높이 칸에 모아두세요. 버리는 양이 확 줄어듭니다.',
        '남은 자투리는 계란찜·볶음밥·된장국이면 거의 다 소진돼요. 간장, 참기름, 깨 세 개만 있으면 반찬이 됩니다.'
      ],
      sols: [
        { label: '밀폐용기 세트', q: '냉장고 밀폐용기 세트', href: 'https://link.coupang.com/a/jvt7UbO59g' },
        { label: '정리 트레이', q: '냉장고 정리 트레이', href: 'https://link.coupang.com/a/jvt875TQTQ' },
        { label: '지퍼백', q: '친환경 지퍼백', href: 'https://link.coupang.com/a/jvuahf1FtI' }
      ]
    },
    {
      id: 'laundry', cat: '살림·정리', emoji: '🧺', base: 1619,
      title: '겨울 빨래 건조 · 냄새',
      line: '실내에 널면 하루가 지나도 안 마르고, 그 꿉꿉한 냄새가 옷에 배어요.',
      tips: [
        '수건과 후드티는 세탁 후 탈수를 한 번 더 돌리세요. 이것만으로 건조 시간이 3분의 1 줄어듭니다.',
        '널 때 옷 사이를 손바닥 하나만큼 벌리고, 선풍기를 아래에서 위로 2시간 틀어주세요. 바람 없는 방에서 하루 종일 말리는 것보다 훨씬 빨라요.',
        '꿉꿉한 냄새는 세균이 남아서예요. 헹굼을 한 번 추가하고 식초 반 컵이면 대부분 잡힙니다. 실내 건조할 땐 제습기를 같이 켜야 냄새가 안 배어요.'
      ],
      sols: [
        { label: '미니 건조기', q: '원룸 미니 건조기', href: 'https://link.coupang.com/a/jvubvIVmoK' },
        { label: '접이식 건조대', q: '접이식 빨래 건조대 대형', href: 'https://link.coupang.com/a/jvucEFv9y0' },
        { label: '제습기', q: '원룸 제습기', href: 'https://link.coupang.com/a/jvtR6EFBFQ' }
      ]
    },
    {
      id: 'storage', cat: '살림·정리', emoji: '🧳', base: 1086,
      title: '원룸 수납 부족',
      line: '옷장은 넘치고, 청소기는 욕실에, 캐리어는 침대 옆에 세워져 있어요.',
      tips: [
        '문 뒤 5cm만 비어도 문걸이 후크와 슬림 수납이 들어갑니다. 화장실 문 뒤엔 청소기 걸이를 다세요.',
        '침대 밑 높이(보통 25~30cm)를 재서 서랍형 수납박스를 넣으면 캐리어와 계절 이불이 다 들어가요. 높이 확인이 먼저입니다.',
        '바닥 면적을 안 먹는 세로 공간이 답이에요. 책상 위 2단 선반, 냉장고 옆 틈새 수납장으로 위로 쌓으세요.'
      ],
      sols: [
        { label: '침대 밑 수납박스', q: '침대 밑 서랍형 수납박스', href: 'https://link.coupang.com/a/jvudFGdGlo' },
        { label: '문걸이 후크', q: '문걸이 후크 수납', href: 'https://link.coupang.com/a/jvueVKN296' },
        { label: '틈새 수납장', q: '슬림 틈새 수납장', href: 'https://link.coupang.com/a/jvuf1ztlfg' }
      ]
    },
    {
      id: 'noise', cat: '소음', emoji: '🔊', base: 1753,
      title: '층간 · 벽간 소음',
      line: '윗집 발소리, 옆집 새벽 샤워 소리. 요즘은 이어폰 끼고 살아요.',
      tips: [
        '벽간 소음은 벽이 아니라 콘센트와 배관 틈으로 들어옵니다. 콘센트 방음 패드를 붙이고, 침대를 배관 있는 벽에서 떼는 것만으로 체감이 달라져요.',
        '귀마개는 폼보다 실리콘 몰드가 새벽 발소리에 강합니다. 며칠 쓰면 코골이도 거의 안 들려요.',
        '밤 10시 넘어 계속되면 관리사무소에 시간과 소리 종류를 적어 전달하세요. 감정 없이 기록이 쌓여야 층간소음 이웃사이센터(1661-2642) 상담도 진행됩니다.'
      ],
      sols: [
        { label: '실리콘 귀마개', q: '실리콘 귀마개 수면', href: 'https://link.coupang.com/a/jvuhaMKSnQ' },
        { label: '콘센트 개스킷', q: '콘센트 방음패드', href: 'https://link.coupang.com/a/jvuixtd8ua' },
        { label: '백색소음기', q: '백색소음기 수면', href: 'https://link.coupang.com/a/jvujtwZ6Vo' }
      ]
    },
    {
      id: 'washer', cat: '청소·위생', emoji: '🌀', base: 891,
      title: '세탁기 통세척 · 먼지',
      line: '세탁한 옷에서 먼지 같은 게 묻어 나오고, 문 고무패킹은 까매져 있어요.',
      tips: [
        '드럼 세탁기 고무패킹을 벌려보면 검은 먼지가 있어요. 과탄산소다를 푼 물에 키친타월을 적셔 닦고 마른 수건으로 물기를 없애세요.',
        '통세척은 전용 클리너보다 60도 온수 코스에 과탄산소다 200g이 저렴하고 확실합니다. 한 달에 한 번이면 충분해요.',
        '세탁 후 문을 2시간 열어두는 것만으로 곰팡이와 냄새 대부분이 예방됩니다. 급하면 문만 살짝 걸쳐두세요.'
      ],
      sols: [
        { label: '과탄산소다', q: '과탄산소다 세탁', href: 'https://link.coupang.com/a/jvukBeXcYe' },
        { label: '세탁조 클리너', q: '세탁조 클리너', href: 'https://link.coupang.com/a/jvulBzJyhw' },
        { label: '패킹 청소 브러시', q: '세탁기 고무패킹 청소 브러시', href: 'https://link.coupang.com/a/jvumOHDlpk' }
      ]
    },
    {
      id: 'bills', cat: '돈', emoji: '🧾', base: 655,
      title: '공과금 · 월세 정산',
      line: '관리비 고지서에 뭐가 뭔지 모르겠고, 이번 달에 왜 이렇게 나왔는지도 모르겠어요.',
      tips: [
        '관리비에서 제일 많이 흔들리는 건 난방·급탕과 전기예요. 지난달 고지서와 항목별로 나란히 놓고 보면 원인이 바로 보입니다.',
        '겨울 전기요금은 구간을 넘는 순간 단가가 확 올라요. 200kWh·400kWh를 넘었는지 앱에서 확인하고, 전기장판·온수매트로 난방을 보조하면 전체 요금이 내려갑니다.',
        '월세는 계좌이체로만 보내고 메모에 월세와 해당 월을 남기세요. 그 내역이 연말 월세 세액공제(연 1,000만원 한도) 증빙이 됩니다.'
      ],
      sols: [
        { label: '대기전력 차단 멀티탭', q: '대기전력 차단 멀티탭', href: 'https://link.coupang.com/a/jvunXEcNsy' },
        { label: '온수매트', q: '온수매트 싱글', href: 'https://link.coupang.com/a/iPk39TXmfY' }
      ]
    }
  ];

  /* ── 쿠팡 파트너스 제휴 링크 (2026-12-16 발급) ── */
  var SOL_NOTE = '이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';

  /* ── 저장소 ───────────────────────────── */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var state = {
    filter: '전체',
    sort: 'hot',
    mine: readJSON(LS_MINE, {}),
    open: {}
  };
  if (typeof state.mine !== 'object' || state.mine === null) state.mine = {};

  var reports = readJSON(LS_REPORTS, []);
  if (!Array.isArray(reports)) reports = [];
  reports = reports.filter(function (r) {
    return r && typeof r.id === 'string' && typeof r.title === 'string' && r.title.trim();
  }).map(function (r) {
    return {
      id: r.id,
      cat: REPORT_CATS.indexOf(r.cat) >= 0 ? r.cat : '살림·정리',
      title: String(r.title).slice(0, 50),
      createdAt: Number(r.createdAt) || Date.now(),
      own: true
    };
  });

  /* ── 유틸 ─────────────────────────────── */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  function fmt(n) { return Number(n).toLocaleString('ko-KR'); }
  function shopURL(q) {
    return 'https://search.shopping.naver.com/search/all?query=' + encodeURIComponent(q);
  }
  function allItems() {
    return reports.map(toReportItem).concat(BASE_ITEMS);
  }
  function toReportItem(r) {
    return { id: r.id, cat: r.cat, emoji: '✍️', base: 0, title: r.title, line: '', tips: [], sols: [], own: true, createdAt: r.createdAt };
  }
  function byId(id) {
    var list = allItems();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function countOf(item) {
    return item.base + (state.mine[item.id] ? 1 : 0);
  }
  function isCand(item) { return countOf(item) >= THRESHOLD; }

  /* ── DOM ──────────────────────────────── */
  var $cards = document.getElementById('cards');
  var $cats = document.getElementById('cats');
  var $sort = document.getElementById('sort');
  var $meta = document.getElementById('list-meta');
  var $empty = document.getElementById('empty');
  var $statTotal = document.getElementById('stat-total');
  var $statMine = document.getElementById('stat-mine');
  var $statCand = document.getElementById('stat-cand');
  var $candList = document.getElementById('cand-list');
  var $toast = document.getElementById('toast');
  var toastTimer = null;

  function toast(msg) {
    if (!$toast) return;
    $toast.textContent = msg;
    $toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $toast.classList.remove('show'); }, 2600);
  }

  /* ── 카테고리 칩 ──────────────────────── */
  function renderChips() {
    if (!$cats) return;
    var counts = {};
    allItems().forEach(function (i) { counts[i.cat] = (counts[i.cat] || 0) + 1; });
    var total = allItems().length;
    $cats.innerHTML = CATS.map(function (c) {
      var n = c === '전체' ? total : (counts[c] || 0);
      return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' +
        (state.filter === c ? 'true' : 'false') + '">' + esc(c) +
        '<span class="n">' + n + '</span></button>';
    }).join('');
  }

  /* ── 정렬·필터 ────────────────────────── */
  function visibleItems() {
    var list = allItems().filter(function (i) {
      return state.filter === '전체' || i.cat === state.filter;
    });
    if (state.sort === 'new') {
      list.sort(function (a, b) {
        if (a.own && b.own) return b.createdAt - a.createdAt;
        if (a.own) return -1;
        if (b.own) return 1;
        return countOf(b) - countOf(a);
      });
    } else {
      list.sort(function (a, b) {
        var d = countOf(b) - countOf(a);
        if (d !== 0) return d;
        if (a.own && b.own) return b.createdAt - a.createdAt;
        if (a.own) return -1;
        if (b.own) return 1;
        return 0;
      });
    }
    return list;
  }

  /* ── 카드 ─────────────────────────────── */
  function badgeHTML() {
    return '<span class="badge">공동구매·OEM 후보</span>';
  }

  function panelHTML(item) {
    if (item.own) {
      return '<div class="panel" hidden>' +
        '<p class="panel-h">해결법</p>' +
        '<p class="empty-tip">아직 정리된 해결법이 없어요. 같은 불편을 겪은 사람이 더 모이면 여기에 정리해 둘게요.</p>' +
        '<div class="sol-list"><a class="sol" href="' + shopURL(item.title) + '" target="_blank" rel="noopener noreferrer nofollow">' +
        '관련 해결템 검색<span class="arw" aria-hidden="true">↗</span></a></div>' +
        '<p class="sol-note">아직 해결템이 없어 관련 상품 검색으로 엽니다.</p>' +
        '<button type="button" class="del" data-del="' + esc(item.id) + '">이 제보 지우기</button>' +
        '</div>';
    }
    var tips = item.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var sols = item.sols.map(function (s) {
      var url = s.href || shopURL(s.q);
      return '<a class="sol" href="' + url + '" target="_blank" rel="noopener noreferrer nofollow">' +
        esc(s.label) + '<span class="arw" aria-hidden="true">↗</span></a>';
    }).join('');
    return '<div class="panel" hidden>' +
      '<p class="panel-h">겪은 사람이 정리한 해결법</p>' +
      '<ol class="tips">' + tips + '</ol>' +
      '<p class="panel-h">이럴 때 사는 것</p>' +
      '<div class="sol-list">' + sols + '</div>' +
      '<p class="sol-note">' + SOL_NOTE + '</p>' +
      '</div>';
  }

  function cardHTML(item) {
    var c = countOf(item);
    var cand = c >= THRESHOLD;
    var pressed = !!state.mine[item.id];
    var pct = Math.min(100, Math.round((c / THRESHOLD) * 100));
    var head = '<div class="card-meta">' +
      '<span class="cat-tag" data-cat="' + esc(item.cat) + '">' + esc(item.cat) + '</span>' +
      (item.own ? '<span class="own-tag">내 제보</span>' : '') +
      (cand ? badgeHTML() : '') +
      '</div>';
    var prog = cand
      ? '<div class="prog is-cand" hidden><div class="prog-bar"><i style="width:100%"></i></div><span>1,000명 돌파</span></div>'
      : '<div class="prog"><div class="prog-bar"><i style="width:' + pct + '%"></i></div><span>' +
        (THRESHOLD - c) + '명 더 모이면 후보</span></div>';

    return '<article class="card' + (cand ? ' is-cand' : '') + '" data-id="' + esc(item.id) + '">' +
      head +
      '<div class="card-head">' +
        '<span class="tile" data-cat="' + esc(item.cat) + '" aria-hidden="true">' + item.emoji + '</span>' +
        '<div>' +
          '<h3 class="card-title">' + esc(item.title) + '</h3>' +
          (item.line ? '<p class="card-line">' + esc(item.line) + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<div class="card-foot">' +
        '<button type="button" class="agree" aria-pressed="' + (pressed ? 'true' : 'false') + '" ' +
          'aria-label="' + (pressed ? '공감 취소' : '나도 겪음') + ', ' + fmt(c) + '명">' +
          '<span class="ico" aria-hidden="true">' + (pressed ? '✓' : '👍') + '</span>' +
          '<span class="label">나도 겪음</span>' +
          '<span class="num">' + fmt(c) + '</span>' +
        '</button>' +
        '<button type="button" class="more" aria-expanded="false" aria-controls="panel-' + esc(item.id) + '">' +
          '해결법' +
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">' +
          '<path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
      '</div>' +
      prog +
      panelHTML(item).replace('<div class="panel"', '<div class="panel" id="panel-' + esc(item.id) + '"') +
      '</article>';
  }

  function renderCards() {
    if (!$cards) return;
    var list = visibleItems();
    $cards.innerHTML = list.map(cardHTML).join('');
    // 상태 복원
    list.forEach(function (item) {
      if (state.open[item.id]) {
        var card = $cards.querySelector('.card[data-id="' + cssEsc(item.id) + '"]');
        if (card) setPanel(card, true);
      }
    });
    if ($empty) $empty.hidden = list.length !== 0;
    $meta.textContent = state.filter === '전체'
      ? '불편 ' + list.length + '가지 · 공감 ' + fmt(list.reduce(function (s, i) { return s + countOf(i); }, 0)) + '명'
      : state.filter + ' ' + list.length + '가지';
  }

  function cssEsc(s) {
    return String(s).replace(/["\\]/g, '\\$&');
  }

  function setPanel(card, open) {
    var more = card.querySelector('.more');
    var panel = card.querySelector('.panel');
    if (!more || !panel) return;
    var id = card.getAttribute('data-id');
    more.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (open) state.open[id] = true; else delete state.open[id];
  }

  /* ── 수치 갱신 ────────────────────────── */
  function renderStats() {
    var items = allItems();
    var total = items.reduce(function (s, i) { return s + countOf(i); }, 0);
    var mine = items.filter(function (i) { return state.mine[i.id]; }).length;
    var cand = items.filter(isCand).length;
    if ($statTotal) $statTotal.textContent = fmt(total);
    if ($statMine) $statMine.textContent = fmt(mine);
    if ($statCand) $statCand.textContent = fmt(cand);
  }

  function renderCandidates() {
    if (!$candList) return;
    var list = allItems().filter(isCand).sort(function (a, b) { return countOf(b) - countOf(a); });
    if (!list.length) {
      $candList.innerHTML = '<p class="cand-empty">아직 1,000명을 넘긴 불편이 없어요. 공감이 모이면 여기에 올라옵니다.</p>';
      return;
    }
    $candList.innerHTML = list.map(function (item) {
      return '<button type="button" class="cand-row" data-open="' + esc(item.id) + '">' +
        '<span class="em" aria-hidden="true">' + item.emoji + '</span>' +
        '<span class="t">' + esc(item.title) + '</span>' +
        '<span class="c">' + fmt(countOf(item)) + '</span>' +
        '</button>';
    }).join('');
  }

  function updateCard(card, item, bumped) {
    var c = countOf(item);
    var pressed = !!state.mine[item.id];
    var agree = card.querySelector('.agree');
    if (agree) {
      agree.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      agree.setAttribute('aria-label', (pressed ? '공감 취소' : '나도 겪음') + ', ' + fmt(c) + '명');
      agree.querySelector('.ico').textContent = pressed ? '✓' : '👍';
      agree.querySelector('.num').textContent = fmt(c);
      if (bumped) {
        agree.classList.remove('bump');
        void agree.offsetWidth;
        agree.classList.add('bump');
      }
    }
    var cand = c >= THRESHOLD;
    var meta = card.querySelector('.card-meta');
    var badge = card.querySelector('.badge');
    if (cand && !badge && meta) {
      meta.insertAdjacentHTML('beforeend', badgeHTML());
    } else if (!cand && badge) {
      badge.remove();
    }
    card.classList.toggle('is-cand', cand);

    var prog = card.querySelector('.prog');
    if (prog) {
      prog.hidden = cand;
      prog.classList.toggle('is-cand', cand);
      var bar = prog.querySelector('.prog-bar i');
      var label = prog.querySelector('span');
      if (cand) {
        if (bar) bar.style.width = '100%';
        if (label) label.textContent = '1,000명 돌파';
      } else {
        if (bar) bar.style.width = Math.min(100, Math.round((c / THRESHOLD) * 100)) + '%';
        if (label) label.textContent = (THRESHOLD - c) + '명 더 모이면 후보';
      }
    }
  }

  /* ── 이벤트 ───────────────────────────── */
  if ($cats) {
    $cats.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      state.filter = btn.getAttribute('data-cat');
      renderChips();
      renderCards();
    });
  }

  if ($sort) {
    $sort.addEventListener('click', function () {
      state.sort = state.sort === 'hot' ? 'new' : 'hot';
      $sort.textContent = state.sort === 'hot' ? '공감 많은 순 ↓' : '최근 제보 먼저 ↓';
      renderCards();
      toast(state.sort === 'hot' ? '공감 많은 순으로 정렬했어요' : '최근 제보를 위로 올렸어요');
    });
  }

  if ($cards) {
    $cards.addEventListener('click', function (e) {
      var agree = e.target.closest('.agree');
      if (agree) {
        var card = agree.closest('.card');
        var id = card.getAttribute('data-id');
        var item = byId(id);
        if (!item) return;
        var was = !!state.mine[id];
        var before = countOf(item);
        if (was) { delete state.mine[id]; } else { state.mine[id] = true; }
        writeJSON(LS_MINE, state.mine);
        var after = countOf(item);
        updateCard(card, item, !was);
        renderStats();
        renderCandidates();
        if (!was && before < THRESHOLD && after >= THRESHOLD) {
          toast('🎉 ' + fmt(after) + '명 돌파! 공동구매·OEM 후보에 올랐어요');
          renderChips();
        } else if (!was && after === THRESHOLD - 1) {
          toast('한 명만 더 누르면 1,000명이에요');
        }
        return;
      }

      var more = e.target.closest('.more');
      if (more) {
        var c2 = more.closest('.card');
        var open = more.getAttribute('aria-expanded') !== 'true';
        setPanel(c2, open);
        return;
      }

      var del = e.target.closest('[data-del]');
      if (del) {
        var did = del.getAttribute('data-del');
        reports = reports.filter(function (r) { return r.id !== did; });
        writeJSON(LS_REPORTS, reports);
        delete state.mine[did];
        writeJSON(LS_MINE, state.mine);
        renderAll();
        toast('제보를 지웠어요');
      }
    });
  }

  if ($candList) {
    $candList.addEventListener('click', function (e) {
      var row = e.target.closest('[data-open]');
      if (!row) return;
      openCard(row.getAttribute('data-open'));
    });
  }

  function openCard(id) {
    var item = byId(id);
    if (!item) return;
    var visible = visibleItems().some(function (i) { return i.id === id; });
    if (!visible) {
      state.filter = '전체';
      renderChips();
      renderCards();
    }
    var card = $cards.querySelector('.card[data-id="' + cssEsc(id) + '"]');
    if (!card) return;
    setPanel(card, true);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('flash');
    setTimeout(function () { card.classList.remove('flash'); }, 1400);
  }

  /* ── 제보 폼 ──────────────────────────── */
  var $form = document.getElementById('report-form');
  var $input = document.getElementById('report-input');
  var $error = document.getElementById('form-error');
  var $pills = document.getElementById('cat-pills');

  if ($pills) {
    $pills.innerHTML = REPORT_CATS.map(function (c, i) {
      return '<label class="cat-pill"><input type="radio" name="cat" value="' + esc(c) + '"' +
        (i === 3 ? ' checked' : '') + '><span>' + esc(c) + '</span></label>';
    }).join('');
  }

  if ($form) {
    $form.addEventListener('submit', function (e) {
      e.preventDefault();
      var title = ($input.value || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
      var catInput = $form.querySelector('input[name="cat"]:checked');
      var cat = catInput ? catInput.value : '살림·정리';
      if ($error) { $error.hidden = true; $error.textContent = ''; }
      if (title.length < 4) {
        if ($error) {
          $error.textContent = '조금 더 자세히 적어주세요. 4자 이상이면 바로 올라가요.';
          $error.hidden = false;
        }
        $input.focus();
        return;
      }
      if (reports.length >= 30) {
        if ($error) {
          $error.textContent = '제보는 30개까지 저장돼요. 필요 없는 제보를 지우고 다시 올려주세요.';
          $error.hidden = false;
        }
        return;
      }
      var id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
      reports.unshift({ id: id, cat: cat, title: title.slice(0, 50), createdAt: Date.now() });
      state.mine[id] = true;
      writeJSON(LS_REPORTS, reports);
      writeJSON(LS_MINE, state.mine);
      $input.value = '';
      state.filter = '전체';
      state.sort = 'new';
      if ($sort) $sort.textContent = '최근 제보 먼저 ↓';
      renderAll();
      toast('제보 고마워요! 맨 위에 붙였어요');
      var first = $cards.querySelector('.card');
      if (first) {
        first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        first.classList.add('flash');
        setTimeout(function () { first.classList.remove('flash'); }, 1400);
      }
    });
  }

  var $emptyBtn = document.getElementById('empty-btn');
  if ($emptyBtn) {
    $emptyBtn.addEventListener('click', function () {
      document.getElementById('report').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { if ($input) $input.focus(); }, 400);
    });
  }

  /* ── 전체 렌더 ────────────────────────── */
  function renderAll() {
    renderChips();
    renderCards();
    renderStats();
    renderCandidates();
  }

  renderAll();
  if (!$sort) return;
  $sort.textContent = state.sort === 'hot' ? '공감 많은 순 ↓' : '최근 제보 먼저 ↓';
})();

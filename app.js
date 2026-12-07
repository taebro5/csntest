// 화면 폭에 맞춰 통째로 확대(1280 기준 수치 그대로 유지)
function fit() {
  // 넓은 화면은 1280 기준으로 통째 확대, 휴대폰(600 이하)은 글자가 너무 작지 않게 1.12배
  const z = innerWidth > 900 ? Math.min(innerWidth / 1280, 1.8) : innerWidth <= 600 ? 1.12 : 1;
  document.documentElement.style.zoom = z;
  document.documentElement.style.setProperty('--vh', innerHeight / z + 'px');
}
fit(); addEventListener('resize', fit);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 게임 카드 — [이름, 게임사 표기, 색상, 장식 글자, 썸네일 경로, 맞춤 방식]
// 썸네일이 있으면 그림이 카드를 덮고 글자는 숨는다. 맞춤 방식 'fit' 은 폭이 좁은 그림을 자르지 않고 통째로 보여 준다.
const I = (f) => `img/${f}.png`;
const GAMES = {
  hot: [
    ['박보', 'LIVE TABLE', 38, '♠', I('01_bac_bo')], ['올림푸스', 'SLOT', 262, '⚡', I('02_gates_of_olympus')],
    ['라이브 룰렛', 'LIVE TABLE', 345, '◎', I('03_roulette_live')], ['에비에이터', 'CRASH', 2, '✈', I('04_aviator')],
    ['오토 룰렛', 'AUTO TABLE', 218, '◉', I('05_roulette_auto'), 'fit'], ['박보 라이브', 'LIVE TABLE', 148, '♣', I('06_bac_bo_live'), 'fit'],
    ['포춘 드래곤', 'SLOT', 292, '龍', I('07_fortune_dragon')], ['럭키 타이거', 'SLOT', 28, '虎', I('08_tigre_sortudo')],
  ],
  slot: [
    ['황금 여신', 'SLOT', 36, '☼', I('09_pgsoft_goddess')], ['번개의 신', 'SLOT', 215, '⚡', I('10_pgsoft_zeus')],
    ['황금 사원', 'SLOT', 30, '◈', I('11_pgsoft_golden_temple')], ['재물신', 'SLOT', 18, '❂', I('12_pgsoft_fortune_god')],
    ['용의 전설', 'SLOT', 280, '龍', I('13_pgsoft_dragon')], ['복동이', 'SLOT', 24, '♥', I('14_pgsoft_lucky_child')],
    ['럭키 젠틀맨', 'SLOT', 130, '♣', I('15_pgsoft_lucky_gentleman')], ['판타지 퀸', 'SLOT', 310, '♛', I('16_pgsoft_fantasy_queen')],
  ],
  live: [
    ['박보', '테이블 01', 38, '♠', I('01_bac_bo')], ['라이브 룰렛', '테이블 02', 345, '◎', I('03_roulette_live')],
    ['박보 라이브', '테이블 03', 148, '♣', I('06_bac_bo_live'), 'fit'], ['오토 룰렛', '테이블 04', 218, '◉', I('05_roulette_auto'), 'fit'],
  ],
};
document.querySelectorAll('.cards').forEach((box) => {
  box.innerHTML = GAMES[box.dataset.set].map(([name, tag, hue, glyph, img, mode], n) => `
    <a class="card${img ? ' has-img' : ''}${mode ? ' ' + mode : ''}" href="#" style="--h:${hue};--n:${n}${img ? `;--img:url('${img}')` : ''}" data-g="${glyph}" aria-label="${name}">
      <i class="art"></i>${box.dataset.set === 'hot' && n < 3 ? '<u class="tag">HOT</u>' : box.dataset.set === 'slot' && n < 2 ? '<u class="tag new">NEW</u>' : ''}<strong>${name}</strong><small>${tag}</small>
      <span class="play"><b></b><em>${name}</em></span>
    </a>`).join('');
});
document.querySelectorAll('.row-ctl [data-dir]').forEach((b) => {
  b.onclick = () => b.closest('.row').querySelector('.cards').scrollBy({ left: b.dataset.dir * 360, behavior: 'smooth' });
});

// 카드: 마우스 위치를 따라 살짝 기울고, 빛이 따라다닌다
if (!calm) document.querySelectorAll('.card').forEach((c) => {
  c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--ry', (x - .5) * 14 + 'deg');
    c.style.setProperty('--rx', (.5 - y) * 12 + 'deg');
    c.style.setProperty('--mx', x * 100 + '%');
    c.style.setProperty('--my', y * 100 + '%');
  });
  c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
});

// 실시간 당첨 띠(자리 표시용 예시 값) — 옆으로 계속 흐르고, 올려 두면 멈춘다
const TICKS = [
  ['₩ 34,200', '김***30', '박보', I('01_bac_bo')], ['₩ 1,100,000', '이***64', '올림푸스', I('02_gates_of_olympus')],
  ['₩ 716,000', '박***89', '라이브 룰렛', I('03_roulette_live')], ['₩ 544,000', '최***99', '에비에이터', I('04_aviator')],
  ['₩ 460,000', '정***01', '포춘 드래곤', I('07_fortune_dragon')], ['₩ 1,350,000', '강***12', '럭키 타이거', I('08_tigre_sortudo')],
  ['₩ 21,400', '윤***42', '재물신', I('12_pgsoft_fortune_god')], ['₩ 88,000', '한***07', '용의 전설', I('13_pgsoft_dragon')],
  ['₩ 252,000', '조***55', '복동이', I('14_pgsoft_lucky_child')], ['₩ 39,500', '임***18', '판타지 퀸', I('16_pgsoft_fantasy_queen')],
];
const tickHtml = TICKS.map(([amt, who, game, img]) => `
  <a class="tick" href="#"><i style="background-image:url('${img}')"></i><p><strong>${amt}</strong><span>${who}</span><small>${game}</small></p></a>`).join('');
document.getElementById('ticks').innerHTML = `<div class="tick-track">${tickHtml}${tickHtml}</div>`;

// 메인 배너 — 가운데(is-on) + 왼쪽(is-prev) + 오른쪽(is-next)
// <article class="slide" data-img="img/파일.png" data-pos="35% 50%"> 처럼 넣으면 배너 그림으로 바뀐다(data-pos 는 보여 줄 위치).
const slides = [...document.querySelectorAll('.slide')];
slides.forEach((s) => {
  if (!s.dataset.img) return;
  s.classList.add('has-img');
  s.style.setProperty('--img', `url('${s.dataset.img}')`);
  if (s.dataset.pos) s.style.setProperty('--pos', s.dataset.pos);
});
const ROLES = ['is-on', 'is-prev', 'is-next'];
const roleOf = (s) => ROLES.find((r) => s.classList.contains(r));
const dots = document.getElementById('dots');
let cur = 0, timer;
dots.innerHTML = slides.map((_, i) => `<button aria-label="배너 ${i + 1}"></button>`).join('');
// 자동 넘김은 켜진 점이 다 차오르면(fill 애니메이션 끝) 넘어간다 → 마우스를 올려 멈추면 점도 같이 멈춘다
function auto() { clearInterval(timer); if (calm) timer = setInterval(() => go(cur + 1), 3000); }
dots.addEventListener('animationend', (e) => { if (e.animationName === 'fill') go(cur + 1); });
function go(n) {
  const len = slides.length;
  cur = (n + len) % len;
  slides.forEach((s, i) => {
    const was = roleOf(s);
    const now = i === cur ? 'is-on' : i === (cur - 1 + len) % len ? 'is-prev' : i === (cur + 1) % len ? 'is-next' : '';
    // 왼쪽 끝 ↔ 오른쪽 끝으로 넘어가는 장은 가운데 배너 뒤를 가로지르지 않게 순간 이동
    const jump = !was || !now || (was !== 'is-on' && now !== 'is-on' && was !== now);
    s.classList.toggle('no-anim', jump);
    ROLES.forEach((r) => s.classList.toggle(r, r === now));
    if (jump) { void s.offsetWidth; s.classList.remove('no-anim'); }
  });
  [...dots.children].forEach((d, i) => d.classList.toggle('is-on', i === cur));
  auto();
}
dots.addEventListener('click', (e) => { const i = [...dots.children].indexOf(e.target); if (i > -1) go(i); });
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
go(0);

// 배너: 끌어서 넘기기 + 올려 두면 자동 넘김 멈춤 + 마우스를 따라 그림이 살짝 움직임 + 옆 배너를 누르면 그쪽으로
const hero = document.querySelector('.hero');
let downX = null;
hero.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) downX = e.clientX; });
addEventListener('pointerup', (e) => {
  if (downX === null) return;
  const dx = e.clientX - downX; downX = null;
  if (Math.abs(dx) > 40) return go(cur + (dx < 0 ? 1 : -1));
  const s = e.target.closest && e.target.closest('.slide');
  if (s && s.classList.contains('is-prev')) go(cur - 1);
  if (s && s.classList.contains('is-next')) go(cur + 1);
});
hero.addEventListener('dragstart', (e) => e.preventDefault());
hero.addEventListener('mouseenter', () => clearInterval(timer));
hero.addEventListener('mouseleave', auto);
// 배너 그림을 미리 풀어 둔다 → 처음 넘어갈 때 멈칫하지 않는다
slides.forEach((s) => { if (!s.dataset.img) return; const im = new Image(); im.src = s.dataset.img; if (im.decode) im.decode().catch(() => {}); });

// 스크롤하면 줄이 아래에서 올라오며 나타남
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }), { threshold: .08 });
  document.querySelectorAll('.filter, .row, .ticker, .band').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}

// 칩 · 상단 탭(하나만 켜짐)
function single(wrap) {
  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    [...wrap.children].forEach((x) => { x.classList.toggle('is-on', x === b); if (x.hasAttribute('aria-selected')) x.setAttribute('aria-selected', x === b); });
  });
}
single(document.getElementById('chips'));
single(document.querySelector('.top .seg'));

// 모바일 사이드바
const side = document.getElementById('side');
document.getElementById('openSide').onclick = () => side.classList.add('is-open');
document.getElementById('scrim').onclick = () => side.classList.remove('is-open');

// 로그인 / 회원가입 창
const modal = document.getElementById('modal');
// img: 탭마다 왼쪽 그림을 따로 둘 수 있다(로그인용 그림이 오면 login 쪽 경로만 바꾸면 된다)
const COPY = {
  login: { title: '환영합니다', sub: '아이디와 비밀번호를 입력하세요', kicker: '다시 오신 것을 환영합니다', a: '최고의', b: '테이블', img: 'img/login-duo.jpg' },
  join:  { title: '회원가입', sub: '아래 정보를 입력해 가입을 신청하세요', kicker: '깔끔한 게임, 빠른 출금', a: '지금', b: '가입하기', img: 'img/login-duo.jpg' },
};
const art = document.querySelector('.modal-art');
let artNow = '';
function setTab(tab) {
  const c = COPY[tab];
  if (c.img !== artNow) {   // 그림이 바뀔 때만 부드럽게 교체
    art.style.setProperty('--img', `url('${c.img}')`);
    if (artNow && !modal.hidden) { art.classList.remove('is-swap'); void art.offsetWidth; art.classList.add('is-swap'); }
    artNow = c.img;
  }
  document.getElementById('mTitle').textContent = c.title;
  document.getElementById('mSub').textContent = c.sub;
  document.getElementById('artKicker').textContent = c.kicker;
  document.getElementById('artA').textContent = c.a;
  document.getElementById('artB').textContent = c.b;
  document.getElementById('fLogin').hidden = tab !== 'login';
  document.getElementById('fJoin').hidden = tab !== 'join';
  document.querySelectorAll('#mTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.tab === tab));
  document.getElementById('mTabs').dataset.tab = tab;   // 탭 뒤의 파란 판이 이 값에 맞춰 미끄러진다
}
let closing;
function openModal(tab) {
  clearTimeout(closing); modal.classList.remove('is-closing'); art.classList.remove('is-swap');
  setTab(tab); modal.hidden = false; document.body.style.overflow = 'hidden';
  modal.querySelector('form:not([hidden]) input').focus({ preventScroll: true });
}
function closeModal() {   // 닫힐 때도 부드럽게 사라진 뒤 숨긴다
  if (modal.hidden) return;
  modal.classList.add('is-closing');
  closing = setTimeout(() => { modal.hidden = true; modal.classList.remove('is-closing'); document.body.style.overflow = ''; }, calm ? 0 : 240);
}
modal.addEventListener('click', (e) => {   // 비밀번호 보기
  const eye = e.target.closest('.eye'); if (!eye) return;
  const inp = eye.parentElement.querySelector('input');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  eye.classList.toggle('is-on', inp.type === 'text');
});
document.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => openModal(b.dataset.open)));
document.getElementById('mTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); });
document.getElementById('closeModal').onclick = closeModal;
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

// ───────── 공지사항(예시 글) ─────────
// [분류, 제목, 날짜, 본문, 고정 여부, 새 글 여부]
const NOTICES = [
  ['공지', '입출금 계좌 확인 안내', '2026.12.07', '입금 계좌는 수시로 변경될 수 있습니다. 입금 전 반드시 고객센터에서 현재 계좌를 확인해 주세요. 이전 계좌로 보낸 금액은 확인에 시간이 걸릴 수 있습니다.', true, true],
  ['점검', '12월 10일(목) 정기 점검 안내 (02:00 ~ 04:00)', '2026.12.06', '더 안정적인 서비스를 위해 정기 점검을 진행합니다. 점검 시간에는 게임 이용과 입출금이 잠시 중단됩니다. 진행 중이던 게임은 점검 전에 마무리해 주세요.', false, true],
  ['이벤트', '주간 캐시백 25% — 매주 월요일 자동 지급', '2026.12.05', '지난 한 주 이용 내역을 기준으로 매주 월요일 오전에 캐시백이 자동 지급됩니다. 따로 신청하지 않아도 되며, 지급 내역은 내 정보에서 확인할 수 있습니다.', false, false],
  ['공지', '사칭 사이트·메신저 주의 안내', '2026.12.03', '헌터카지노는 공식 주소와 공식 고객센터 외에는 어떤 경로로도 개인 연락을 드리지 않습니다. 비밀번호나 인증번호를 묻는 연락은 모두 사칭이니 응하지 마세요.', false, false],
  ['이벤트', '신규 슬롯 8종 추가 기념 출석 이벤트', '2026.12.01', '새로 들어온 슬롯 8종을 기념해 7일 연속 출석 시 보너스를 드립니다. 자세한 조건은 이벤트 화면에서 확인해 주세요.', false, false],
  ['공지', '책임감 있는 이용 — 이용 한도 설정 기능 안내', '2026.11.28', '하루·주간 이용 한도를 직접 정할 수 있는 기능이 추가되었습니다. 내 정보에서 한도를 설정하면 초과 시 자동으로 이용이 제한됩니다.', false, false],
];
const nList = document.getElementById('notices');
nList.innerHTML = NOTICES.map(([cat, title, date, body, pin, isNew], n) => `
  <li class="notice spot is-pop" data-cat="${cat}" style="--n:${n}">
    <button class="n-head" aria-expanded="false">
      <span class="n-cat" data-c="${cat}">${cat}</span>${pin ? '<span class="n-pin">📌</span>' : ''}
      <strong>${title}</strong>${isNew ? '<em class="n-new">NEW</em>' : ''}<time>${date}</time><i class="n-arrow"></i>
    </button>
    <div class="n-body"><div><p>${body}</p></div></div>
  </li>`).join('');
function openNotice(li, on) {
  [...nList.children].forEach((x) => { const o = x === li && on; x.classList.toggle('is-open', o); x.querySelector('.n-head').setAttribute('aria-expanded', o); });
}
nList.addEventListener('click', (e) => { const h = e.target.closest('.n-head'); if (h) openNotice(h.parentElement, !h.parentElement.classList.contains('is-open')); });
const nTabs = document.getElementById('nTabs');
single(nTabs);
nTabs.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  let n = 0;
  [...nList.children].forEach((li) => {
    const show = b.dataset.cat === 'all' || li.dataset.cat === b.dataset.cat;
    li.classList.toggle('is-hide', !show); li.classList.remove('is-pop', 'is-open');
    if (show) { li.style.setProperty('--n', n++); void li.offsetWidth; li.classList.add('is-pop'); }
  });
});

// 한 줄 공지: 4초마다 위로 넘어가며 다음 글, 누르면 그 글이 펼쳐진 채로 공지사항으로 이동
const nbView = document.querySelector('.nb-view');
let nbI = 0;
const nbHtml = (i) => `<b style="color:#fff;font-weight:600">[${NOTICES[i][0]}]</b>${NOTICES[i][1]}<time>${NOTICES[i][2]}</time>`;
document.getElementById('nbText').innerHTML = nbHtml(0);
if (!calm) setInterval(() => {
  if (document.getElementById('nbar').matches(':hover')) return;
  const old = nbView.querySelector('.nb-text:not(.is-out)');
  nbI = (nbI + 1) % NOTICES.length;
  const next = document.createElement('span');
  next.className = 'nb-text is-pre'; next.innerHTML = nbHtml(nbI);
  nbView.appendChild(next); void next.offsetWidth; next.classList.remove('is-pre');
  if (old) { old.classList.add('is-out'); setTimeout(() => old.remove(), 600); }
}, 4000);
document.getElementById('nbar').addEventListener('click', () => {
  nTabs.querySelector('[data-cat=all]').click();
  openNotice(nList.children[nbI], true);
});

// 숫자가 0에서 차오름(화면에 들어올 때 한 번)
const countIO = new IntersectionObserver((list) => list.forEach((x) => {
  if (!x.isIntersecting) return; countIO.unobserve(x.target);
  const el = x.target, to = +el.dataset.count, t0 = performance.now(), dur = 1400;
  if (calm) return (el.textContent = to.toLocaleString());
  (function step(t) { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))).toLocaleString(); if (p < 1) requestAnimationFrame(step); })(t0);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

// 누른 자리에서 물결이 퍼짐
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.btn, .chip, .row-ctl button, .seg button'); if (!b || calm) return;
  const r = b.getBoundingClientRect(), s = document.createElement('span');
  s.className = 'ripple';
  s.style.left = (e.clientX - r.left) / r.width * 100 + '%';
  s.style.top = (e.clientY - r.top) / r.height * 100 + '%';
  b.appendChild(s); setTimeout(() => s.remove(), 700);
});

// 마우스를 따라오는 은은한 빛(.spot)
document.addEventListener('pointermove', (e) => {
  const el = e.target.closest && e.target.closest('.spot'); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--sx', (e.clientX - r.left) / r.width * 100 + '%');
  el.style.setProperty('--sy', (e.clientY - r.top) / r.height * 100 + '%');
});

// 스크롤: 상단 그림자 + 맨 위로 버튼
const topBar = document.querySelector('.top'), toTop = document.getElementById('toTop');
addEventListener('scroll', () => { topBar.classList.toggle('is-scrolled', scrollY > 8); toTop.classList.toggle('is-on', scrollY > 500); }, { passive: true });
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

// 주소 끝에 #login / #join 을 붙이면 창이 열린 채로 시작
if (COPY[location.hash.slice(1)]) openModal(location.hash.slice(1));

// 맨 아래 띠: 마우스를 따라 그림이 살짝 움직임
const band = document.getElementById('band');
if (band && !calm) {
  band.addEventListener('pointermove', (e) => {
    const r = band.getBoundingClientRect();
    band.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    band.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });
  band.addEventListener('pointerleave', () => { band.style.removeProperty('--px'); band.style.removeProperty('--py'); });
}
// 이벤트 카드: 마우스를 따라 그림이 살짝 움직임
if (!calm) document.querySelectorAll('.camp-card.has-img').forEach((c) => {
  c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--sxn', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    c.style.setProperty('--syn', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });
  c.addEventListener('pointerleave', () => { c.style.removeProperty('--sxn'); c.style.removeProperty('--syn'); });
});
// ───────── 사이드 메뉴 ─────────
// [아이콘, 이름, 꼬리표, 펼침 하위 항목(예시), 주소]  아이콘이 '글자:…' 면 글자를 아이콘 자리에 쓴다.
const MENU = [
  [
    ['ball', '스포츠', '', ['축구', '농구', '야구', '배구']],
    ['esport', 'e스포츠', 'new'],
    ['field', '프리매치', 'premium', ['국내 리그', '해외 리그']],
    ['timer', '인플레이'],
    ['cards', '카지노', '', null, '#', true],
    ['chip', 'TITI홀덤', 'holdem'],
    ['slot', '슬롯'],
    ['mini', '미니게임', 'hot', ['파워볼', '사다리', '달팽이']],
    ['token', '토큰게임', '', ['하이로우', '룰렛', '바카라']],
    ['글자:bet 365', 'bet365', '', ['가상 축구', '개 경주']],
  ],
  [
    ['result', '경기결과', '', ['스포츠', '미니게임']],
    ['receipt', '베팅내역', '', ['스포츠', '카지노', '미니게임']],
  ],
  [
    ['medal', '명예의전당'],
    ['trophy', '우승팀 베팅', 'new'],
    ['quest', '보물찾기 이벤트', 'event'],
    ['lotto', 'LOTTO 이벤트', 'event'],
    ['balloon', '이벤트 받기', 'event'],
    ['gift', '이벤트', 'event'],
    ['chat', '회원게시판'],
    ['mega', '공지&규정', '', null, '#notice'],
  ],
];
const BDG = { new: 'NEW', premium: 'PREMIUM', holdem: 'HOLDEM', hot: 'HOT', event: 'EVENT' };
const gnb = document.getElementById('gnb');
gnb.innerHTML = MENU.map((group) => `<ul class="mgroup">${group.map(([ico, name, bdg, sub, href, on]) => {
  const icon = ico.startsWith('글자:') ? `<span class="txt-ico">${ico.slice(3).replace(' ', '<br>')}</span>` : `<span class="ico" data-i="${ico}"></span>`;
  const inner = `${icon}<b>${name}</b>${bdg ? `<em class="bdg ${bdg}">${BDG[bdg]}</em>` : ''}`;
  return sub
    ? `<li class="has-sub"><button class="mi" aria-expanded="false">${inner}<i class="chev"></i></button><div class="sub"><div>${sub.map((s, k) => `<a href="#" style="--k:${k}">${s}</a>`).join('')}</div></div></li>`
    : `<li><a class="mi${on ? ' is-on' : ''}" href="${href || '#'}">${inner}</a></li>`;
}).join('')}</ul>`).join('');
gnb.addEventListener('click', (e) => {   // 펼침: 한 번에 하나만
  const b = e.target.closest('.has-sub > .mi'); if (!b) return;
  const li = b.parentElement, open = !li.classList.contains('is-open');
  gnb.querySelectorAll('.has-sub.is-open').forEach((x) => { x.classList.remove('is-open'); x.firstElementChild.setAttribute('aria-expanded', false); });
  li.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
});
// ───────── 첫 화면 팝업 ─────────
// [이름(저장용), 그림, 아래 버튼을 눌렀을 때: 'join' 이면 회원가입 창, 주소면 이동, 없으면 닫기]
// 한 줄을 지우면 그 팝업은 안 뜬다. "24시간 동안 보지 않기"는 이 브라우저에 시각을 적어 두고 24시간 뒤 다시 뜬다.
const POPUPS = [
  ['newbie', 'img/popup-1.jpg', 'join'],
  ['maint', 'img/popup-2.jpg', '#/notice'],
  ['levelup', 'img/popup-3.jpg', ''],
];
const popKey = (id) => 'hunter-pop-' + id;
const popHidden = (id) => { try { return Date.now() - (+localStorage.getItem(popKey(id)) || 0) < 864e5; } catch (e) { return false; } };
function showPopups(force) {
  if (document.querySelector('.pops')) return;
  const list = POPUPS.filter(([id]) => force || !popHidden(id));
  if (!list.length) return;
  const wrap = document.createElement('div');
  wrap.className = 'pops';
  wrap.innerHTML = `<div class="pops-row">${list.map(([id, img, go], n) => `
    <div class="pop" data-id="${id}" data-go="${go}" style="--n:${n}" role="dialog" aria-label="안내 팝업">
      <span class="pop-img" style="--img:url('${img}')"></span>
      <button class="pop-x" data-act="close" aria-label="닫기"></button><button class="pop-go" data-act="go" aria-label="확인"></button>
      <div class="pop-bar"><button data-act="day"><i></i>24시간 동안 보지 않기</button><button data-act="close">닫기</button></div>
    </div>`).join('')}</div>`;
  document.body.appendChild(wrap);
  const closeAll = () => { wrap.classList.add('is-closing'); setTimeout(() => wrap.remove(), calm ? 0 : 250); document.removeEventListener('keydown', onKey); };
  const closeOne = (pop) => { pop.classList.add('is-out'); setTimeout(() => { pop.remove(); if (!wrap.querySelector('.pop')) closeAll(); }, calm ? 0 : 300); };
  const onKey = (e) => { if (e.key === 'Escape') closeAll(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap || e.target.classList.contains('pops-row')) return closeAll();   // 바깥을 누르면 전부 닫힘
    const b = e.target.closest('[data-act]'); if (!b) return;
    const pop = b.closest('.pop'), act = b.dataset.act, go = pop.dataset.go;
    if (act === 'day') { try { localStorage.setItem(popKey(pop.dataset.id), Date.now()); } catch (err) {} }
    if (act === 'go' && go) { closeAll(); if (go === 'join' || go === 'login') openModal(go); else location.hash = go; return; }
    closeOne(pop);
  });
}
// 홈 화면으로 들어왔을 때만 띄운다(로그인 창이나 다른 메뉴 화면으로 바로 들어온 경우는 제외)
if (!location.hash || location.hash === '#/') setTimeout(showPopups, calm ? 0 : 1800);   // 접속 모션이 끝난 뒤에 띄운다
// 하단의 "이벤트 팝업 다시 보기": 보지 않기 기록을 지우고 다시 띄운다(시안 확인용)
const footLinks = document.querySelector('.foot-bottom p:last-child');
if (footLinks) {
  footLinks.insertAdjacentHTML('beforeend', '<button class="pop-again" id="popAgain">이벤트 팝업 다시 보기</button>');
  document.getElementById('popAgain').onclick = () => { POPUPS.forEach(([id]) => { try { localStorage.removeItem(popKey(id)); } catch (e) {} }); showPopups(true); };
}
// 모바일: 사이드바 안의 접기 버튼으로 닫기
document.querySelector('.collapse').onclick = () => side.classList.remove('is-open');
// 접속 모션: 끝난 뒤 화면에서 치운다(모션 자체는 CSS 만으로 돌아가고 스스로 사라진다)
const introEl = document.getElementById('introScreen');
if (introEl) setTimeout(() => introEl.remove(), calm ? 0 : 2100);
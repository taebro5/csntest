// 메뉴별 화면(초안) — 주소 끝의 #/이름 으로 화면이 바뀐다. 모든 글·숫자·팀 이름은 자리 표시용 예시다.
// app.js 의 GAMES, NOTICES, I, single, openModal 을 그대로 쓴다.
const vHome = document.getElementById('vHome'), vPage = document.getElementById('vPage');
const won = (n) => '₩ ' + n.toLocaleString();
const gameCard = ([name, tag, hue, glyph, img, mode], n) => `
  <a class="card${img ? ' has-img' : ''}${mode ? ' ' + mode : ''}" href="#" style="--h:${hue};--n:${n}${img ? `;--img:url('${img}')` : ''}" data-g="${glyph}" aria-label="${name}">
    <i class="art"></i><strong>${name}</strong><small>${tag}</small><span class="play"><b></b><em>${name}</em></span></a>`;
const G = (name, tag, hue, glyph) => [name, tag, hue, glyph, ''];
const chipsHtml = (list, on) => `<div class="chips pg-chips">${list.map((c, i) => `<button class="chip${(on ? c === on : !i) ? ' is-on' : ''}" data-v="${c}"><i></i>${c}</button>`).join('')}</div>`;
const accItem = (cat, title, meta, body, n) => `
  <li class="notice spot is-pop" data-cat="${cat}" style="--n:${n}"><button class="n-head" aria-expanded="false">
    <span class="n-cat" data-c="${cat}">${cat}</span><strong>${title}</strong><time>${meta}</time><i class="n-arrow"></i></button>
    <div class="n-body"><div><p>${body}</p></div></div></li>`;
const needLogin = (msg) => `<div class="empty"><span class="badge"><span class="ico" data-i="lock"></span></span><h3>로그인이 필요합니다</h3><p>${msg}</p><button class="btn primary" data-open="login">로그인<i>›</i></button></div>`;

// ───────── 화면 목록 ─────────
const MATCH = {
  sports: [
    ['코리아 프로리그', '12.08 19:00', '서울 타이거즈', '부산 웨일즈', [1.85, 3.40, 4.10]],
    ['코리아 프로리그', '12.08 19:30', '인천 유나이티드', '대전 스타즈', [2.20, 3.15, 3.05]],
    ['유럽 챔피언스컵', '12.09 04:00', 'FC 노르딕', '레알 솔라', [2.75, 3.30, 2.45]],
    ['유럽 챔피언스컵', '12.09 04:00', 'AC 아드리아', '올림픽 리옹스', [1.62, 3.80, 5.20]],
    ['북미 농구리그', '12.09 09:30', '시티 호크스', '베이 워리어스', [1.95, null, 1.87]],
    ['재팬 베이스볼', '12.09 18:00', '도쿄 파이어', '오사카 블루', [1.74, null, 2.08]],
  ],
  esports: [
    ['MOBA 챔피언십', '12.08 17:00', 'T-Storm', 'Blue Hawks', [1.45, null, 2.65]],
    ['MOBA 챔피언십', '12.08 20:00', 'Nova Five', 'Seoul Edge', [1.90, null, 1.90]],
    ['FPS 프로리그', '12.08 22:00', 'Iron Wolves', 'Red Comet', [2.30, null, 1.58]],
    ['배틀로얄 오픈', '12.09 19:00', 'Arctic', 'Phantom', [1.72, null, 2.05]],
  ],
  prematch: [
    ['국내 리그', '12.10 19:00', '수원 블루윙', '광주 피닉스', [2.05, 3.20, 3.45]],
    ['국내 리그', '12.10 19:30', '울산 드래곤즈', '전주 그린', [1.70, 3.60, 4.80]],
    ['해외 리그', '12.11 05:00', '노던 시티', '사우스 로버스', [2.50, 3.25, 2.70]],
    ['해외 리그', '12.11 05:00', '웨스트 유나이티드', '이스트 빌라', [1.98, 3.35, 3.70]],
  ],
  inplay: [
    ['코리아 프로리그', '후반 62′', '서울 타이거즈', '부산 웨일즈', [1.35, 4.60, 8.50], '2 : 0'],
    ['유럽 챔피언스컵', '전반 31′', 'FC 노르딕', '레알 솔라', [3.10, 2.90, 2.40], '0 : 0'],
    ['북미 농구리그', '3쿼터 04:12', '시티 호크스', '베이 워리어스', [1.55, null, 2.40], '71 : 64'],
    ['MOBA 챔피언십', '2세트 18′', 'T-Storm', 'Blue Hawks', [1.20, null, 4.10], '1 : 0'],
  ],
};
const PAGES = {
  sports:   { title: '스포츠', icon: 'ball', kind: 'sports', desc: '오늘 열리는 경기와 배당을 한눈에 확인하세요.', tabs: ['전체', '축구', '농구', '야구', '배구'] },
  esports:  { title: 'e스포츠', icon: 'esport', kind: 'sports', desc: '주요 e스포츠 리그 경기를 실시간 배당으로 즐기세요.', tabs: ['전체', 'MOBA', 'FPS', '배틀로얄'] },
  prematch: { title: '프리매치', icon: 'field', kind: 'sports', desc: '경기 시작 전 미리 보는 프리미엄 배당.', tabs: ['전체', '국내 리그', '해외 리그'] },
  inplay:   { title: '인플레이', icon: 'timer', kind: 'sports', desc: '진행 중인 경기에 실시간으로 참여하세요.', tabs: ['전체', '축구', '농구', 'e스포츠'], live: true },
  outright: { title: '우승팀 베팅', icon: 'trophy', kind: 'outright', desc: '시즌 우승팀을 미리 맞혀 보세요.' },
  casino:   { title: '카지노', icon: 'cards', kind: 'lobby', desc: '실시간 딜러와 함께하는 라이브 테이블.', tabs: ['전체', '바카라', '룰렛', '블랙잭', '게임쇼'],
    games: () => [...GAMES.hot.slice(0, 6), G('스피드 바카라', 'LIVE TABLE', 222, '♠'), G('드래곤 타이거', 'LIVE TABLE', 350, '龍'), G('블랙잭 VIP', 'LIVE TABLE', 205, '♣'), G('식보', 'LIVE TABLE', 190, '⚅'), G('메가 휠', 'GAME SHOW', 285, '◉'), G('라이트닝 룰렛', 'LIVE TABLE', 268, '⚡')] },
  slots:    { title: '슬롯', icon: 'slot', kind: 'lobby', desc: '새로 들어온 슬롯부터 인기 슬롯까지.', tabs: ['전체', '인기', '신규', '잭팟', '클래식'],
    games: () => [...GAMES.slot, GAMES.hot[1], GAMES.hot[6], GAMES.hot[7], G('럭키 세븐', 'SLOT', 320, '7'), G('잭팟 킹', 'JACKPOT', 52, '♛'), G('보물선', 'SLOT', 190, '⚓')] },
  holdem:   { title: 'TITI홀덤', icon: 'chip', kind: 'lobby', desc: '원하는 블라인드의 테이블에 바로 앉으세요.', tabs: ['전체', '초보', '일반', '하이', '토너먼트'],
    games: () => [G('초보 테이블', '블라인드 100/200', 150, '♣'), G('일반 테이블', '블라인드 500/1천', 215, '♠'), G('하이 테이블', '블라인드 5천/1만', 268, '♦'), G('VIP 테이블', '블라인드 1만/2만', 42, '♛'), G('데일리 토너', '매일 21:00', 345, '★'), G('주말 토너', '토 22:00', 20, '♥')] },
  minigame: { title: '미니게임', icon: 'mini', kind: 'lobby', desc: '짧고 빠르게 즐기는 미니게임.', tabs: ['전체', '파워볼', '사다리', '달팽이'],
    games: () => [G('파워볼', '5분 회차', 222, '◎'), G('스피드 파워볼', '3분 회차', 262, '◉'), G('사다리', '5분 회차', 150, '☰'), G('스피드 사다리', '1분 회차', 130, '☷'), G('달팽이', '3분 회차', 42, '◔'), G('키노', '5분 회차', 320, '8')] },
  token:    { title: '토큰게임', icon: 'token', kind: 'lobby', desc: '토큰으로 즐기는 빠른 테이블 게임.', tabs: ['전체', '하이로우', '룰렛', '바카라'],
    games: () => [G('하이로우', 'TOKEN', 205, '⇅'), G('토큰 룰렛', 'TOKEN', 345, '◎'), G('토큰 바카라', 'TOKEN', 38, '♠'), G('그래프', 'TOKEN', 2, '↗'), G('마인', 'TOKEN', 150, '◆'), G('다이스', 'TOKEN', 285, '⚄')] },
  virtual:  { title: 'bet365', icon: 'ball', kind: 'lobby', desc: '24시간 열리는 가상 경기.', tabs: ['전체', '가상 축구', '개 경주'],
    games: () => [G('가상 축구', '3분 간격', 130, '⚽'), G('프리미어십', '3분 간격', 215, '⚑'), G('슈퍼리그', '3분 간격', 262, '★'), G('개 경주', '2분 간격', 28, '➤'), G('경마', '3분 간격', 42, '♞')] },
  results:  { title: '경기결과', icon: 'result', kind: 'results', desc: '종료된 경기의 결과를 확인하세요.', tabs: ['스포츠', '미니게임'] },
  history:  { title: '베팅내역', icon: 'receipt', kind: 'history', desc: '내가 참여한 내역을 한곳에서 확인하세요.', tabs: ['스포츠', '카지노', '미니게임'] },
  rank:     { title: '명예의전당', icon: 'medal', kind: 'rank', desc: '이번 주 가장 크게 당첨된 회원들입니다.' },
  events:   { title: '이벤트', icon: 'gift', kind: 'events', desc: '지금 진행 중인 모든 혜택.', tabs: ['전체', '진행 중', '종료'] },
  claim:    { title: '이벤트 받기', icon: 'balloon', kind: 'claim', desc: '받을 수 있는 혜택을 확인하고 바로 받으세요.' },
  treasure: { title: '보물찾기 이벤트', icon: 'quest', kind: 'treasure', desc: '상자를 열어 숨은 보상을 찾아보세요. 하루 3번까지 열 수 있습니다.' },
  lotto:    { title: 'LOTTO 이벤트', icon: 'lotto', kind: 'lotto', desc: '번호 6개를 골라 응모하세요. 매주 일요일 추첨.' },
  board:    { title: '회원게시판', icon: 'chat', kind: 'board', desc: '회원들이 직접 나누는 후기와 정보.', tabs: ['전체', '후기', '정보', '자유'] },
  notice:   { title: '공지&규정', icon: 'mega', kind: 'notice', desc: '중요한 안내와 이용 규정을 확인하세요.', tabs: ['공지', '규정'] },
  support:  { title: '고객센터', icon: 'chat', kind: 'support', desc: '24시간 실시간으로 도와드립니다.' },
};

// ───────── 화면별 그리기 ─────────
const RENDER = {
  lobby(p, el, tab) {
    el.innerHTML = `<label class="search"><span class="ico" data-i="search"></span><input type="search" placeholder="${p.title} 안에서 검색…"></label>
      ${chipsHtml(p.tabs, tab)}<div class="pg-grid reveal is-in">${p.games().map(gameCard).join('')}</div>`;
    const grid = el.querySelector('.pg-grid');
    el.querySelector('.search input').addEventListener('input', (e) => {
      const q = e.target.value.trim();
      grid.querySelectorAll('.card').forEach((c) => (c.hidden = q && !c.getAttribute('aria-label').includes(q)));
    });
    el.querySelector('.pg-chips').addEventListener('click', (e) => { if (e.target.closest('.chip')) { grid.classList.remove('is-shuffle'); void grid.offsetWidth; grid.classList.add('is-shuffle'); } });
  },
  sports(p, el, tab, slug) {
    const rows = MATCH[slug].map(([lg, time, h, a, o, score], n) => `
      <li class="match spot is-pop" style="--n:${n}">
        <div class="m-info"><span class="m-lg">${lg}</span><span class="m-time${p.live ? ' live' : ''}">${p.live ? '<i></i>' : ''}${time}</span></div>
        <div class="m-teams"><b>${h}</b><em>${score || 'VS'}</em><b>${a}</b></div>
        <div class="m-odds">${[['승', o[0]], ['무', o[1]], ['패', o[2]]].map(([k, v]) => v ? `<button class="odd" data-pick="${h} vs ${a} · ${k}" data-odd="${v}"><small>${k}</small>${v.toFixed(2)}</button>` : '<span class="odd none">–</span>').join('')}</div>
      </li>`).join('');
    el.innerHTML = `${chipsHtml(p.tabs, tab)}<div class="sp-wrap"><ul class="matches">${rows}</ul>
      <aside class="slip"><h3>베팅 슬립<em id="slipN">0</em></h3><ul id="slipList"></ul><p class="slip-empty">배당을 누르면 여기에 담깁니다.</p>
        <div class="slip-sum"><label>베팅 금액<input id="slipAmt" type="text" inputmode="numeric" value="10,000"></label>
        <p>총 배당<b id="slipOdd">0.00</b></p><p>예상 당첨금<b id="slipWin">₩ 0</b></p>
        <button class="btn primary" data-open="login">베팅하기<i>›</i></button></div></aside></div>`;
    const list = el.querySelector('#slipList'), amt = el.querySelector('#slipAmt');
    const sum = () => {
      const picks = [...el.querySelectorAll('.odd.is-on')];
      const total = picks.reduce((x, b) => x * +b.dataset.odd, 1);
      list.innerHTML = picks.map((b) => `<li><span>${b.dataset.pick}</span><b>${(+b.dataset.odd).toFixed(2)}</b></li>`).join('');
      el.querySelector('.slip').classList.toggle('has', picks.length > 0);
      el.querySelector('#slipN').textContent = picks.length;
      el.querySelector('#slipOdd').textContent = picks.length ? total.toFixed(2) : '0.00';
      el.querySelector('#slipWin').textContent = won(picks.length ? Math.round((+amt.value.replace(/\D/g, '') || 0) * total) : 0);
    };
    el.querySelector('.matches').addEventListener('click', (e) => {
      const b = e.target.closest('button.odd'); if (!b) return;
      const on = !b.classList.contains('is-on');
      b.parentElement.querySelectorAll('.odd').forEach((x) => x.classList.remove('is-on'));   // 한 경기에 하나만
      b.classList.toggle('is-on', on); sum();
    });
    amt.addEventListener('input', () => { amt.value = (+amt.value.replace(/\D/g, '') || 0).toLocaleString(); sum(); });
  },
  outright(p, el) {
    const teams = [['서울 타이거즈', 2.80, 78], ['울산 드래곤즈', 3.50, 66], ['부산 웨일즈', 5.00, 52], ['인천 유나이티드', 7.50, 40], ['수원 블루윙', 12.0, 28], ['대전 스타즈', 21.0, 16]];
    el.innerHTML = `<div class="panel"><div class="panel-head"><h3>코리아 프로리그 2026 우승</h3><span>마감 2026.12.31</span></div><ul class="outs">${teams.map(([t, o, w], n) => `
      <li class="spot is-pop" style="--n:${n}"><b>${n + 1}</b><strong>${t}</strong><span class="bar"><i style="--w:${w}%"></i></span><button class="odd" data-open="login">${o.toFixed(2)}</button></li>`).join('')}</ul></div>`;
  },
  results(p, el, tab) {
    const rows = [['12.07 21:00', '코리아 프로리그', '서울 타이거즈 vs 대전 스타즈', '3 : 1', '홈 승'], ['12.07 19:00', '코리아 프로리그', '부산 웨일즈 vs 수원 블루윙', '1 : 1', '무'], ['12.07 09:30', '북미 농구리그', '시티 호크스 vs 레이크 킹스', '104 : 98', '홈 승'], ['12.06 18:00', '재팬 베이스볼', '도쿄 파이어 vs 나고야 윈드', '2 : 5', '원정 승'], ['12.06 04:00', '유럽 챔피언스컵', 'FC 노르딕 vs AC 아드리아', '0 : 2', '원정 승']];
    el.innerHTML = `${chipsHtml(p.tabs, tab)}<div class="panel"><table class="tbl res"><thead><tr><th>시간</th><th>리그</th><th>경기</th><th>결과</th><th>판정</th></tr></thead><tbody>${rows.map((r, n) => `
      <tr class="is-pop" style="--n:${n}"><td>${r[0]}</td><td>${r[1]}</td><td class="l">${r[2]}</td><td><b>${r[3]}</b></td><td><span class="pill">${r[4]}</span></td></tr>`).join('')}</tbody></table></div>`;
  },
  history(p, el, tab) { el.innerHTML = chipsHtml(p.tabs, tab) + needLogin('로그인하면 최근 30일 베팅내역을 볼 수 있습니다.'); },
  rank(p, el) {
    const top = [['김***30', '올림푸스', 48200000], ['이***64', '라이브 룰렛', 31500000], ['박***89', '포춘 드래곤', 22740000]];
    const rest = [['최***99', '박보', 15300000], ['정***01', '에비에이터', 12880000], ['강***12', '럭키 타이거', 9420000], ['윤***42', '재물신', 7150000], ['한***07', '용의 전설', 6030000]];
    el.innerHTML = `<div class="podium">${[1, 0, 2].map((i) => `<div class="pod p${i + 1} spot is-pop" style="--n:${i}"><span class="pod-n">${i + 1}</span><strong>${top[i][0]}</strong><small>${top[i][1]}</small><b>${won(top[i][2])}</b></div>`).join('')}</div>
      <div class="panel"><table class="tbl"><thead><tr><th>순위</th><th>회원</th><th>게임</th><th>당첨금</th></tr></thead><tbody>${rest.map((r, n) => `
      <tr class="is-pop" style="--n:${n + 3}"><td>${n + 4}</td><td>${r[0]}</td><td class="l">${r[1]}</td><td><b>${won(r[2])}</b></td></tr>`).join('')}</tbody></table></div>`;
  },
  events(p, el, tab) {
    const ev = [['img/camp-big.jpg', '첫충 보너스', '상시 진행', '진행 중', 'wide'], ['img/camp-1.jpg', '매일 출석', '상시 진행', '진행 중'], ['img/camp-2.jpg', '지인 추천', '상시 진행', '진행 중'], ['img/camp-3.jpg', '주간 랭킹', '매주 월 ~ 일', '진행 중'],
      ['', '주간 캐시백 25%', '매주 월요일 지급', '진행 중'], ['', '신규 슬롯 8종 출석 이벤트', '12.01 ~ 12.14', '진행 중'], ['', '11월 럭키 드로우', '11.01 ~ 11.30', '종료']];
    el.innerHTML = `${chipsHtml(p.tabs, tab)}<div class="ev-grid">${ev.map(([img, t, when, st, wide], n) => `
      <a class="ev spot is-pop${wide ? ' wide' : ''}${st === '종료' ? ' end' : ''}" href="#/claim" data-st="${st}" style="--n:${n}">
        <span class="ev-img${img ? '' : ' txt'}" ${img ? `style="--img:url('${img}')"` : ''}>${img ? '' : `<b>${t}</b>`}</span>
        <span class="ev-meta"><strong>${t}</strong><time>${when}</time><em class="pill${st === '종료' ? ' off' : ''}">${st}</em></span></a>`).join('')}</div>`;
    el.querySelector('.pg-chips').addEventListener('click', (e) => {
      const c = e.target.closest('.chip'); if (!c) return;
      el.querySelectorAll('.ev').forEach((x) => (x.hidden = c.dataset.v !== '전체' && x.dataset.st !== c.dataset.v));
    });
  },
  claim(p, el) {
    const items = [['gift', '첫 충전 보너스', '첫 충전 금액의 일정 비율을 보너스로 드립니다.', '최대 ₩ 300,000'], ['balloon', '오늘의 출석 보상', '7일 연속 출석하면 보상이 커집니다.', '₩ 5,000'], ['trophy', '주간 캐시백', '지난주 이용 내역 기준으로 자동 계산됩니다.', '25%'], ['user', '지인 추천 보상', '추천한 지인이 가입하면 함께 받습니다.', '₩ 30,000']];
    el.innerHTML = `<div class="week">${['월', '화', '수', '목', '금', '토', '일'].map((d, i) => `<span class="day${i < 1 ? ' done' : i === 1 ? ' today' : ''}"><small>${d}</small><b>${i < 1 ? '✓' : i + 1}</b></span>`).join('')}</div>
      <ul class="claims">${items.map(([ic, t, d, a], n) => `<li class="spot is-pop" style="--n:${n}"><span class="badge"><span class="ico" data-i="${ic}"></span></span><p><strong>${t}</strong><small>${d}</small></p><b>${a}</b><button class="btn primary" data-open="login">받기<i>›</i></button></li>`).join('')}</ul>`;
  },
  treasure(p, el) {
    const prizes = ['₩ 1,000', '₩ 3,000', '꽝', '₩ 5,000', '무료 스핀 5회', '꽝', '₩ 10,000', '무료 스핀 10회', '₩ 50,000'];
    let left = 3;
    el.innerHTML = `<p class="tries">남은 기회 <b id="tLeft">3</b>번</p><div class="chests">${prizes.map((_, n) => `<button class="chest is-pop" style="--n:${n}"><span class="c-front">?</span><span class="c-back"></span></button>`).join('')}</div><p class="hint">시안용 예시입니다. 실제 보상은 지급되지 않습니다.</p>`;
    const pool = prizes.slice().sort(() => Math.random() - .5);
    el.querySelector('.chests').addEventListener('click', (e) => {
      const c = e.target.closest('.chest'); if (!c || c.classList.contains('is-open') || !left) return;
      const prize = pool.pop();
      c.querySelector('.c-back').textContent = prize; c.classList.add('is-open'); c.classList.toggle('win', prize !== '꽝');
      el.querySelector('#tLeft').textContent = --left;
      if (!left) el.querySelector('.chests').classList.add('is-done');
    });
  },
  lotto(p, el) {
    el.innerHTML = `<div class="lotto-wrap"><div class="panel"><div class="panel-head"><h3>번호 고르기</h3><span><b id="lN">0</b> / 6</span></div>
      <div class="balls">${Array.from({ length: 45 }, (_, i) => `<button class="ball" style="--n:${i}">${i + 1}</button>`).join('')}</div>
      <div class="lotto-btns"><button class="btn ghost" id="lAuto">자동 선택</button><button class="btn ghost" id="lReset">다시 고르기</button><button class="btn primary" data-open="login">응모하기<i>›</i></button></div></div>
      <aside class="panel"><div class="panel-head"><h3>지난 회차 당첨 번호</h3><span>제 48회</span></div><div class="last">${[4, 11, 19, 27, 33, 41].map((n) => `<b class="ball is-on">${n}</b>`).join('')}</div>
      <ul class="kv"><li>1등 (6개 일치)<b>₩ 10,000,000</b></li><li>2등 (5개 일치)<b>₩ 1,000,000</b></li><li>3등 (4개 일치)<b>₩ 100,000</b></li><li>다음 추첨<b>12.13 (일) 21:00</b></li></ul></aside></div>`;
    const balls = [...el.querySelectorAll('.balls .ball')], cnt = () => (el.querySelector('#lN').textContent = balls.filter((b) => b.classList.contains('is-on')).length);
    el.querySelector('.balls').addEventListener('click', (e) => { const b = e.target.closest('.ball'); if (!b) return; if (b.classList.contains('is-on') || balls.filter((x) => x.classList.contains('is-on')).length < 6) b.classList.toggle('is-on'); cnt(); });
    el.querySelector('#lReset').onclick = () => { balls.forEach((b) => b.classList.remove('is-on')); cnt(); };
    el.querySelector('#lAuto').onclick = () => { balls.forEach((b) => b.classList.remove('is-on')); balls.slice().sort(() => Math.random() - .5).slice(0, 6).forEach((b, i) => setTimeout(() => { b.classList.add('is-on'); cnt(); }, i * 90)); };
  },
  board(p, el, tab) {
    const posts = [['후기', '라이브 룰렛 처음 해봤는데 진행이 빠르네요', '김***30', '12.07', 214, 12], ['정보', '출금 신청할 때 확인하면 좋은 3가지', '이***64', '12.07', 532, 28], ['자유', '오늘 출석 7일차 달성했습니다', '박***89', '12.06', 98, 5], ['후기', '고객센터 답변 3분 만에 받았어요', '최***99', '12.06', 301, 9], ['정보', '신규 슬롯 8종 간단 비교', '정***01', '12.05', 745, 41], ['자유', '주말 토너먼트 같이 하실 분', '강***12', '12.05', 167, 17], ['후기', '주간 캐시백 월요일 오전에 들어왔습니다', '윤***42', '12.04', 289, 8]];
    el.innerHTML = `<div class="bar-row">${chipsHtml(p.tabs, tab)}<button class="btn primary" data-open="login">글쓰기<i>›</i></button></div>
      <div class="panel"><table class="tbl board"><thead><tr><th>분류</th><th>제목</th><th>글쓴이</th><th>날짜</th><th>조회</th></tr></thead><tbody>${posts.map((r, n) => `
      <tr class="is-pop" data-cat="${r[0]}" style="--n:${n}"><td><span class="n-cat" data-c="${r[0] === '정보' ? '이벤트' : r[0] === '자유' ? '점검' : '공지'}">${r[0]}</span></td><td class="l"><a href="#" onclick="return false">${r[1]}</a><em class="cmt">${r[5]}</em></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div>
      <div class="pager"><button>‹</button><button class="is-on">1</button><button>2</button><button>3</button><button>›</button></div>`;
    el.querySelector('.pg-chips').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) el.querySelectorAll('tbody tr').forEach((x) => (x.hidden = c.dataset.v !== '전체' && x.dataset.cat !== c.dataset.v)); });
  },
  notice(p, el, tab) {
    const rules = [['규정', '베팅 규정', '경기 시작 이후 접수된 베팅, 배당 오류가 확인된 베팅은 취소될 수 있습니다. 한 경기에서 서로 반대되는 결과에 동시에 베팅할 수 없습니다.'], ['규정', '입출금 규정', '입금은 본인 명의 계좌로만 가능합니다. 출금은 가입 시 등록한 계좌로만 처리되며, 처리 시간은 상황에 따라 달라질 수 있습니다.'], ['규정', '보너스 규정', '보너스는 정해진 이용 조건을 채운 뒤 출금할 수 있습니다. 보너스만을 노린 반복 이용이 확인되면 지급이 취소될 수 있습니다.'], ['규정', '계정 규정', '한 사람은 하나의 계정만 사용할 수 있습니다. 계정 양도와 공유는 금지되며, 확인 시 이용이 제한됩니다.']];
    const draw = (which) => { el.querySelector('.notices').innerHTML = (which === '규정' ? rules.map((r, n) => accItem(r[0], r[1], '상시', r[2], n)) : NOTICES.map((x, n) => accItem(x[0], x[1], x[2], x[3], n))).join(''); };
    el.innerHTML = `${chipsHtml(p.tabs, tab)}<ul class="notices"></ul>`;
    draw(tab === '규정' ? '규정' : '공지');
    el.querySelector('.pg-chips').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) draw(c.dataset.v); });
  },
  support(p, el) {
    const faq = [['계정', '비밀번호를 잊어버렸어요', '로그인 창의 "비밀번호를 잊으셨나요?"를 누르고 가입할 때 등록한 휴대폰 번호로 본인 확인을 하면 새 비밀번호를 설정할 수 있습니다.'], ['입출금', '출금은 얼마나 걸리나요?', '신청 후 순서대로 처리됩니다. 점검 시간이나 신청이 몰리는 시간대에는 조금 더 걸릴 수 있습니다.'], ['입출금', '입금했는데 반영이 안 됐어요', '입금자명과 금액이 신청 내용과 같은지 확인해 주세요. 다르면 실시간 상담으로 알려 주시면 바로 확인해 드립니다.'], ['이벤트', '보너스는 언제 출금할 수 있나요?', '각 이벤트에 정해진 이용 조건을 채우면 출금할 수 있습니다. 조건은 이벤트 화면에서 확인할 수 있습니다.'], ['이용', '이용 한도를 정하고 싶어요', '내 정보에서 하루·주간 한도를 직접 정할 수 있습니다. 한도를 넘으면 자동으로 이용이 제한됩니다.']];
    el.innerHTML = `<div class="sup-cards">${[['chat', '실시간 상담', '평균 응답 1분 이내', '상담 시작'], ['note', '1:1 문의', '답변은 문의 내역에서 확인', '문의 남기기'], ['mega', '공지&규정', '점검·규정 안내 모아 보기', '바로 가기']].map(([ic, t, d, b], n) => `
      <a class="sup-card spot is-pop" style="--n:${n}" href="${n === 2 ? '#/notice' : '#'}" ${n === 2 ? '' : 'onclick="return false"'}><span class="badge"><span class="ico" data-i="${ic}"></span></span><strong>${t}</strong><small>${d}</small><em>${b} ›</em></a>`).join('')}</div>
      <div class="sup-wrap"><section><h3 class="sec">자주 묻는 질문</h3><ul class="notices">${faq.map((f, n) => accItem(f[0], f[1], '', f[2], n)).join('')}</ul></section>
      <form class="panel ask" onsubmit="return false"><h3 class="sec">1:1 문의 남기기</h3>
        <label class="field"><span class="ico" data-i="note"></span><input type="text" placeholder="제목"></label>
        <textarea placeholder="문의 내용을 적어 주세요"></textarea>
        <button class="btn primary" data-open="login">문의 보내기<i>›</i></button><p class="hint">문의는 로그인 후 보낼 수 있습니다.</p></form></div>`;
  },
};

// ───────── 화면 전환 ─────────
function route() {
  const h = location.hash;
  const [slug, q] = h.startsWith('#/') ? h.slice(2).split('?') : [''];
  const p = PAGES[slug];
  const tab = q && q.startsWith('t=') ? decodeURIComponent(q.slice(2)) : '';
  document.querySelectorAll('#gnb .mi').forEach((m) => m.classList.toggle('is-on', m.dataset.slug === (slug || 'casino')));
  side.classList.remove('is-open');   // 모바일: 화면이 바뀌면 메뉴를 닫는다
  document.querySelectorAll('.mnav [data-slug]').forEach((m) => m.classList.toggle('is-on', m.dataset.slug === (slug || 'home')));
  const sportsy = p && (p.kind === 'sports' || p.kind === 'outright');
  document.querySelectorAll('.top .seg button').forEach((b, i) => { b.classList.toggle('is-on', !!sportsy === (i === 1)); });
  if (!p) { vPage.hidden = true; vHome.hidden = false; return; }
  vHome.hidden = true; vPage.hidden = false;
  vPage.innerHTML = `<div class="pg"><header class="pg-head"><a class="pg-back" href="#/" aria-label="홈으로">‹</a>
    <span class="badge"><span class="ico" data-i="${p.icon}"></span></span><div><p class="crumb">홈 › ${p.title}</p><h1>${p.title}</h1><p>${p.desc}</p></div></header>
    <div class="pg-body"></div></div>`;
  RENDER[p.kind](p, vPage.querySelector('.pg-body'), p.tabs && p.tabs.includes(tab) ? tab : '', slug);
  vPage.querySelectorAll('.pg-chips').forEach(single);
  scrollTo(0, 0);
}
vPage.addEventListener('click', (e) => {   // 화면 안에서 공통으로 쓰는 동작: 펼침 목록, 로그인 창 열기
  const head = e.target.closest('.n-head');
  if (head) { const li = head.parentElement, on = !li.classList.contains('is-open'); li.parentElement.querySelectorAll('.notice.is-open').forEach((x) => x.classList.remove('is-open')); li.classList.toggle('is-open', on); head.setAttribute('aria-expanded', on); }
  const op = e.target.closest('[data-open]'); if (op) openModal(op.dataset.open);
  if (e.target.closest('.card')) e.preventDefault();
});

// ───────── 연결 주소 붙이기 ─────────
const SLUG = { '스포츠': 'sports', 'e스포츠': 'esports', '프리매치': 'prematch', '인플레이': 'inplay', '카지노': 'casino', 'TITI홀덤': 'holdem', '슬롯': 'slots', '미니게임': 'minigame', '토큰게임': 'token', 'bet365': 'virtual',
  '경기결과': 'results', '베팅내역': 'history', '명예의전당': 'rank', '우승팀 베팅': 'outright', '보물찾기 이벤트': 'treasure', 'LOTTO 이벤트': 'lotto', '이벤트 받기': 'claim', '이벤트': 'events', '회원게시판': 'board', '공지&규정': 'notice' };
document.querySelectorAll('#gnb .mi').forEach((m) => {
  const s = SLUG[m.querySelector('b').textContent]; if (!s) return;
  m.dataset.slug = s;
  if (m.tagName === 'A') m.href = '#/' + s; else m.addEventListener('click', () => { location.hash = '#/' + s; });
  m.parentElement.querySelectorAll('.sub a').forEach((a) => { a.href = `#/${s}?t=${encodeURIComponent(a.textContent)}`; });
});
const FOOT = { '전체 게임': 'casino', '라이브 카지노': 'casino', '슬롯': 'slots', '게임사': 'casino', '첫충 보너스': 'events', '주간 캐시백': 'events', '출석 이벤트': 'claim', 'VIP 라운지': 'rank', '공지사항': 'notice', '실시간 상담': 'support', '자주 묻는 질문': 'support', '책임감 있는 이용': 'notice?t=' + encodeURIComponent('규정') };
document.querySelectorAll('.foot-col a').forEach((a) => { if (FOOT[a.textContent]) a.href = '#/' + FOOT[a.textContent]; });
document.querySelectorAll('.brand').forEach((a) => (a.href = '#/'));
['events', 'claim', 'events', 'rank'].forEach((s, i) => { const c = document.querySelectorAll('.camp-card')[i]; if (c) c.href = '#/' + s; });
['token', 'events', 'claim'].forEach((s, i) => { const c = document.querySelectorAll('.promo-tile')[i]; if (c) c.href = '#/' + s; });
document.querySelector('.help-card .btn').onclick = () => { location.hash = '#/support'; };
document.querySelector('.help-card .tiny').href = '#/support';
document.querySelector('.nb-more').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); location.hash = '#/notice'; });
document.querySelector('.top-right').insertAdjacentHTML('afterbegin', '<a class="btn ghost sup-btn" href="#/support"><span class="ico" data-i="chat"></span>고객센터</a>');
document.querySelectorAll('.top .seg button').forEach((b, i) => b.addEventListener('click', () => { location.hash = i ? '#/sports' : '#/'; }));
const bandEl = document.getElementById('band'); if (bandEl) bandEl.addEventListener('click', () => { location.hash = '#/casino'; });

// 모바일 하단 탭(홈 · 스포츠 · 카지노 · 이벤트 · 메뉴)
document.body.insertAdjacentHTML('beforeend', `<nav class="mnav" aria-label="빠른 메뉴">
  <a href="#/" data-slug="home"><span class="ico" data-i="grid"></span>홈</a>
  <a href="#/sports" data-slug="sports"><span class="ico" data-i="ball"></span>스포츠</a>
  <a href="#/casino" data-slug="casino" class="mid"><span class="ico" data-i="cards"></span>카지노</a>
  <a href="#/events" data-slug="events"><span class="ico" data-i="gift"></span>이벤트</a>
  <button id="mnavMenu"><span class="ico" data-i="menu"></span>메뉴</button></nav>`);
document.getElementById('mnavMenu').onclick = () => side.classList.toggle('is-open');
addEventListener('hashchange', route);
route();

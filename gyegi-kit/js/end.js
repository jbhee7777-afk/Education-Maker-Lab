/* 묶음. 새 달 파일은 이 파일보다 먼저 불러요 */
(function () {
  ACTS.sort((a, b) => ORDER.indexOf(a.c) - ORDER.indexOf(b.c) || a.day[1] - b.day[1]);
  const S = (n, d, img, f) => ({ n, d, img, ids: ACTS.filter(f).map(a => a.id) }), h = (...k) => a => k.includes(a.id);
  window.SETS = [S('3월에 먼저 할 넷', '달력, 삼일절, 경칩, 물의 날', 'frog', h('m3cal', 'm3flag', 'm3frog', 'm3water')), S('역사와 기억', '이야기를 듣고 약속하기', 'tgpole', h('m3flag', 'm3sea', 'm3ahn')), S('과학과 환경', '재고, 만지고, 견주기', 'drop', h('m3soil', 'm3pi', 'm3equi', 'm3water', 'm3weather')), S('마음과 관계', '나와 친구를 돌아보기', 'heart', h('m3who', 'm3happy', 'm3tax'))];
  SETS.forEach(q => q.m = 3);
  /* 다른 달은 과목과 구분에서 자동으로 묶어요 */
  const has = (...k) => a => k.some(q => (a.sub || []).includes(q)), G = [['역사와 기억', '이야기를 듣고 기억하기', a => ['국경일', '기념일'].includes(a.kind) && has('사회')(a)], ['과학과 환경', '재고, 만지고, 견주기', has('과학', '수학')], ['절기와 명절', '철마다 하던 일 따라 하기', a => ['절기', '명절·세시'].includes(a.kind)], ['마음과 관계', '나와 친구를 돌아보기', has('도덕')]];
  ORDER.filter(m => m !== 3).forEach(m => G.forEach(([n, d, f]) => { const L = ACTS.filter(a => a.c === m && f(a)); if (L.length > 1) SETS.push({ m, n: `${m}월 ${n}`, d, img: L[0].img, ids: L.map(a => a.id) }); }));
  window.SUBS = ['국어', '수학', '사회', '과학', '도덕', '미술', '창체'];
})();

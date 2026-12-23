/* 수업 글 → 수업. 달 파일(month04.js …)은 LES`...` 안에 줄 단위로 적어요.
   @id | 4/1 또는 4/5.2(같은 날 둘째) | 그림 | 칸색 | 과목 | 분
   이름, 무슨 날, 소개, 학년은 수업 리스트(list.js)에서 가져와요. 줄 앞의 12> 34> 56> 36> 14> 는 그 학년에만 나와요. */
(function () {
  const { T, R, E, LN, pic, SUB } = EN, { ox, tch, I, OUT } = KIT, W = '#FFFFFF', CUT = '#B3A593', FL = { yellow: '#93AD6E', sky: '#FFFFFF', pale: '#E4B65C', green: '#F5E1AE', coral: '#9CC3D0' };
  const GR = { '전체': [1, 6], '고': [5, 6], '저·중': [1, 4], '중·고': [3, 6] };
  const nl = s => String(s || '').trim().replace(/~/g, '\n'), bar = s => s.split('|').map(q => q.trim()), semi = s => s.split(';').map(q => q.trim()), pair = s => { const i = s.indexOf(': '); return i < 0 ? [nl(s), ''] : [nl(s.slice(0, i)), nl(s.slice(i + 2))]; };
  /* 학년 표시가 있는 줄 고르기 */
  const pick = (L, x) => L.map(s => { const m = s.match(/^([1-6])([1-6])>\s*/); return m ? x.lv >= +m[1] && x.lv <= +m[2] ? s.slice(m[0].length) : null : s; }).filter(Boolean);
  const band = x => x.lv <= 2 ? 0 : x.lv <= 4 ? 1 : 2, tri = s => { const p = s.split(' / ').map(q => q.trim()); return p.length === 1 ? [p[0], p[0], p[0]] : p.length === 2 ? [p[0], p[1], p[1]] : p; };
  const keys = s => tri(s).map(q => q === '-' || !q ? [] : q.split(/\s+/));

  /* ── 그려 넣는 도안 ── */
  const rot = (o, a) => Object.assign(o, { rot: a });
  const BR = { ㄱ: '4', ㄴ: '14', ㄷ: '24', ㄹ: '5', ㅁ: '15', ㅂ: '45', ㅅ: '6', ㅈ: '46', ㅊ: '56', ㅋ: '124', ㅌ: '125', ㅍ: '145', ㅎ: '245' }, BV = { ㅏ: '126', ㅑ: '345', ㅓ: '234', ㅕ: '156', ㅗ: '136', ㅛ: '346', ㅜ: '134', ㅠ: '146', ㅡ: '246', ㅣ: '135', ㅐ: '1235', ㅔ: '1345', ㅚ: '13456', ㅢ: '2456' }, BF = { ㄱ: '1', ㄴ: '25', ㄷ: '35', ㄹ: '2', ㅁ: '26', ㅂ: '12', ㅅ: '3', ㅇ: '2356', ㅈ: '13', ㅊ: '23', ㅋ: '235', ㅌ: '236', ㅍ: '256', ㅎ: '356' };
  const cell = (x, y, s, on) => [1, 2, 3, 4, 5, 6].map(i => { const a = x + (i > 3 ? s : 0), b = y + ((i - 1) % 3) * s, f = on.includes(i), d = f ? s * .62 : s * .3; return E(a - d / 2 + s * .31, b - d / 2 + s * .31, d, d, f ? OUT : '#D6CABA'); });
  const MO = { ㄱ: '.-..', ㄴ: '..-.', ㄷ: '-...', ㄹ: '...-', ㅁ: '--', ㅂ: '.--', ㅅ: '--.', ㅇ: '-.-', ㅈ: '.--.', ㅊ: '-.-.', ㅋ: '-..-', ㅌ: '--..', ㅍ: '---', ㅎ: '.---', ㅏ: '.', ㅑ: '..', ㅓ: '-', ㅕ: '...', ㅗ: '.-', ㅛ: '-.', ㅜ: '....', ㅠ: '.-.', ㅡ: '-..', ㅣ: '..-' };
  const F = {
    /* 원 칸수 | 이름들 : 돌림판, 시간표 */
    원: [6.3, (X, Y, w, h, c, a) => { const n = +a[0], L = a[1] ? semi(a[1]) : [], r = 3, cx = X + w / 2, cy = Y + 3.1; return [E(cx - r, cy - r, 2 * r, 2 * r, W, { st: OUT, lw: 1.8 })].concat(n < 2 ? [] : Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n - Math.PI / 2, u = t + Math.PI / n; return [LN(cx, cy, cx + r * Math.cos(t), cy + r * Math.sin(t), OUT, { lw: 1.2 })].concat(L[i] ? [T(cx + r * .8 * Math.cos(u) - .7, cy + r * .8 * Math.sin(u) - .2, 1.4, .4, L[i], { s: 13, b: 1, al: 'c', va: 'm' })] : []); }).flat(), (n < 2 ? [] : [E(cx - .12, cy - .12, .24, .24, OUT)])); }],
    /* 말판 칸수 | 번호=글 ; ... */
    말판: [7.4, (X, Y, w, h, c, a) => { const n = +a[0], M = {}; (a[1] ? semi(a[1]) : []).forEach(s => { const [k, v] = s.split('='); M[+k] = nl(v); }); const co = 5, ro = Math.ceil(n / co), g = .1, bw = (w - g * (co - 1)) / co, bh = (7.3 - g * (ro - 1)) / ro; return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / co), k = r % 2 ? co - 1 - i % co : i % co, x = X + k * (bw + g), y = Y + r * (bh + g), t = M[i + 1]; const last = i === n - 1, turn = i % co === co - 1 && !last; return [R(x, y, bw, bh, t || !i || last ? c.tint : W, { st: OUT, lw: 1.5 }), T(x + .08, y + .05, .6, .28, i ? last ? '도착' : i + 1 : '출발', { s: 11, b: 1 })].concat(t ? [T(x + .06, y + .32, bw - .12, bh - .38, t, { s: 12, al: 'c', va: 'm', lh: 1.25, min: 9 })] : [], last ? [] : turn ? [R(x + bw / 2 - .1, y + bh, .2, g, OUT)] : [R(r % 2 ? x - g : x + bw, y + bh / 2 - .1, g, .2, OUT)]); }).flat(); }],
    /* 층 | 이름들 : 위에서 아래로 */
    층: [7.6, (X, Y, w, h, c, a) => { const L = semi(a[0]), k = 7.5 / L.length, S = a[1] ? semi(a[1]) : []; return L.flatMap((s, i) => [R(X, Y + i * k, w, k - .08, S[i] || W, { st: OUT, lw: 1.5 }), R(X, Y + i * k, 2, .34, c.pop), T(X + .05, Y + i * k, 1.9, .34, s, { s: 12, b: 1, al: 'c', va: 'm' })]); }],
    /* 그래프 가로 이름들 | 칸수 | 세로 이름 */
    그래프: [4.6, (X, Y, w, h, c, a) => { const L = semi(a[0]), n = +a[1] || 10, q = (w - .5) / L.length, k = 3.9 / n; return [T(X, Y - .05, 3, .28, a[2] || '', { s: 11, c: SUB })].concat(Array.from({ length: n + 1 }, (_, i) => [LN(X + .5, Y + .25 + k * i, X + w, Y + .25 + k * i, i === n ? OUT : '#D6CABA', { lw: i === n ? 2 : .8 }), T(X, Y + .1 + k * i, .42, .3, n - i, { s: 10, al: 'r', va: 'm', c: SUB })]).flat(), L.map((s, i) => T(X + .5 + q * i, Y + 4.2, q, .32, s, { s: 12, b: 1, al: 'c', va: 'm' })), L.map((_, i) => LN(X + .5 + q * i, Y + .25, X + .5 + q * i, Y + 4.15, '#D6CABA', { lw: .8 })), [LN(X + .5, Y + .25, X + .5, Y + 4.15, OUT, { lw: 2 })]); }],
    시계: [4.4, (X, Y, w, h, c, a) => { const m = a[0] ? semi(a[0]) : ['']; return m.flatMap((s, k) => { const r = m.length > 1 ? 1.6 : 2.05, cx = X + w / m.length * (k + .5), cy = Y + 2.2; return [E(cx - r, cy - r, 2 * r, 2 * r, W, { st: OUT, lw: 2 }), E(cx - .06, cy - .06, .12, .12, OUT)].concat(Array.from({ length: 12 }, (_, i) => { const t = (i + 1) * Math.PI / 6 - Math.PI / 2; return T(cx + (r - .25) * Math.cos(t) - .25, cy + (r - .25) * Math.sin(t) - .17, .5, .34, i + 1, { s: 14, b: 1, al: 'c', va: 'm' }); }), s ? [T(cx - 1, cy + .35, 2, .35, s, { s: 12, al: 'c', va: 'm', c: SUB })] : []); }); }],
    /* 문: 가운데를 자르고 양쪽을 여는 종이 */
    문: [7.6, (X, Y, w, h, c, a) => [R(X + .3, Y, w - .6, 7.4, W, { st: OUT, lw: 2 }), LN(X + w / 2, Y + .8, X + w / 2, Y + 6.6, '#D8405A', { lw: 1.6 }), LN(X + 1.3, Y + .8, X + w - 1.3, Y + .8, '#D8405A', { lw: 1.6 }), LN(X + 1.3, Y + 6.6, X + w - 1.3, Y + 6.6, '#D8405A', { lw: 1.6 }), LN(X + 1.3, Y + .8, X + 1.3, Y + 6.6, OUT, { dash: 1 }), LN(X + w - 1.3, Y + .8, X + w - 1.3, Y + 6.6, OUT, { dash: 1 }), E(X + w / 2 - .4, Y + 3.6, .2, .2, OUT), E(X + w / 2 + .2, Y + 3.6, .2, .2, OUT), T(X + 1, Y + .2, w - 2, .45, a[0] || '빨간 선은 자르고 점선은 접어요', { s: 13, al: 'c', va: 'm', c: SUB })]],
    엽서: [4, (X, Y, w, h, c, a) => [R(X, Y, w, 3.9, W, { st: OUT, lw: 2 }), T(X + .25, Y + .2, 4.6, .4, a[0] || '받는 사람', { s: 15, b: 1, va: 'm' })].concat([0, 1, 2, 3, 4].map(i => LN(X + .25, Y + 1.2 + i * .53, X + w - 2.2, Y + 1.2 + i * .53)), [R(X + w - 1.6, Y + .25, 1.3, 1.5, W, { st: OUT, lw: 1.2, dash: 1 }), T(X + w - 1.6, Y + .25, 1.3, 1.5, '우표\n그리기', { s: 11, c: SUB, al: 'c', va: 'm' })])],
    편지: [5.4, (X, Y, w, h, c, a) => [R(X, Y, w, 5.3, W, { st: OUT, lw: 1.8 }), T(X + .3, Y + .2, w - .6, .45, a[0], { s: 16, b: 1, va: 'm' })].concat(Array.from({ length: 8 }, (_, i) => LN(X + .3, Y + 1.1 + i * .5, X + w - .3, Y + 1.1 + i * .5)), [T(X + w - 2.4, Y + 4.72, 2.1, .4, a[1] || '', { s: 13, al: 'r', va: 'm' })])],
    /* 띠 칸수 | 이름들 : 가로로 긴 칸 */
    띠: [1.7, (X, Y, w, h, c, a) => { const n = +a[0], L = a[1] ? semi(a[1]) : [], q = w / n; return Array.from({ length: n }, (_, i) => [R(X + q * i, Y + .05, q, 1.15, W, { st: OUT, lw: 1.3 }), T(X + q * i, Y + 1.24, q, .34, L[i] || i + 1, { s: 11.5, al: 'c', va: 'm' })]).flat(); }],
    /* 증 장수 | 제목 | 적을 것들 : 신분증, 등록증 */
    증: [7.6, (X, Y, w, h, c, a) => { const n = +a[0], co = n > 3 ? 2 : 1, ro = Math.ceil(n / co), g = .16, bw = (w - g * (co - 1)) / co, bh = (7.5 - g * (ro - 1)) / ro, L = semi(a[2]); return Array.from({ length: n }, (_, i) => { const x = X + (i % co) * (bw + g), y = Y + Math.floor(i / co) * (bh + g), pw = co > 1 ? 1.05 : 2, k = (bh - .72) / L.length; return [R(x, y, bw, bh, W, { st: OUT, lw: 1.6 }), R(x, y, bw, .46, c.pop), T(x + .12, y, bw - .24, .46, a[1], { s: 15, b: 1, va: 'm' }), R(x + .14, y + .6, pw, Math.min(bh - .75, pw * 1.25), W, { st: OUT, lw: 1.2, dash: 1 })].concat(L.flatMap((s, j) => [T(x + pw + .28, y + .56 + k * j, bw - pw - .4, .28, s, { s: 11.5, b: 1 }), LN(x + pw + .28, y + .52 + k * (j + 1), x + bw - .15, y + .52 + k * (j + 1))])); }).flat(); }],
    쿠폰: [7.6, (X, Y, w, h, c, a) => { const n = +a[0], ro = Math.ceil(n / 2), bw = w / 2, bh = 7.5 / ro, L = a[2] ? semi(a[2]) : []; return Array.from({ length: n }, (_, i) => { const x = X + (i % 2) * bw, y = Y + Math.floor(i / 2) * bh; return [R(x, y, bw, bh, null, { st: CUT, lw: .9, dash: 1 }), R(x + .14, y + .14, bw - .28, bh - .28, W, { st: OUT, lw: 1.6 }), R(x + .14, y + .14, bw - .28, .42, c.pop), T(x + .2, y + .14, bw - .4, .42, a[1], { s: 14, b: 1, al: 'c', va: 'm' }), T(x + .3, y + .62, bw - .6, bh - 1.2, L[i] || '', { s: 14, al: 'c', va: 'm' }), LN(x + .4, y + bh - .32, x + bw - .4, y + bh - .32), T(x + .4, y + bh - .62, 1.4, .26, '쓰는 사람', { s: 10, c: SUB })]; }).flat(); }],
    모눈: [7.2, (X, Y, w, h, c, a) => { const n = 16, q = w / n, m = Math.floor(7.1 / q); return [...Array(n + 1)].map((_, i) => LN(X + q * i, Y, X + q * i, Y + q * m, '#D6CABA', { lw: .8 })).concat([...Array(m + 1)].map((_, i) => LN(X, Y + q * i, X + w, Y + q * i, '#D6CABA', { lw: .8 })), [R(X, Y, w, q * m, null, { st: OUT, lw: 1.6 })]); }],
    네컷: [6.6, (X, Y, w, h, c, a) => { const L = semi(a[0]), g = .14, bw = (w - g) / 2, bh = 3.18; return [0, 1, 2, 3].flatMap(i => { const x = X + (i % 2) * (bw + g), y = Y + Math.floor(i / 2) * (bh + g); return [R(x, y, bw, bh, W, { st: OUT, lw: 1.8 }), R(x, y, 1.5, .34, c.pop), T(x, y, 1.5, .34, L[i] || i + 1, { s: 12, b: 1, al: 'c', va: 'm' }), LN(x + .2, y + bh - .2, x + bw - .2, y + bh - .2)]; }); }],
    신문: [8.2, (X, Y, w, h, c, a) => [LN(X, Y, X + w, Y, OUT, { lw: 3 }), T(X, Y + .08, w, .75, a[0], { s: 34, b: 1, al: 'c', va: 'm' }), LN(X, Y + .9, X + w, Y + .9, OUT, { lw: 1.5 }), T(X, Y + .94, w, .3, a[1] || '         년     월     일      기자:', { s: 12, al: 'c', va: 'm' }), LN(X, Y + 1.28, X + w, Y + 1.28, OUT, { lw: 1.5 }), T(X, Y + 1.36, w, .3, '큰 제목', { s: 11, c: SUB }), LN(X, Y + 2.15, X + w, Y + 2.15), R(X, Y + 2.35, 3.4, 2.7, W, { st: OUT, lw: 1.5 }), T(X + .1, Y + 2.42, 3, .3, '사진 대신 그림', { s: 11, c: SUB })].concat([0, 1, 2, 3, 4, 5].map(i => LN(X + 3.6, Y + 2.72 + i * .46, X + w, Y + 2.72 + i * .46)), [T(X, Y + 5.2, 3.3, .3, a[2] || '누구에게 들었나요?', { s: 13, b: 1 }), T(X + 3.6, Y + 5.2, 3.4, .3, a[3] || '알리는 말', { s: 13, b: 1 })], [0, 1, 2, 3, 4].flatMap(i => [LN(X, Y + 5.95 + i * .48, X + 3.4, Y + 5.95 + i * .48), LN(X + 3.6, Y + 5.95 + i * .48, X + w, Y + 5.95 + i * .48)]))],
    /* 선그림 이름 | 크기 */
    그림: [6.6, (X, Y, w, h, c, a) => { const s = +a[1] || 6.4; return [I(X + (w - s) / 2, Y, s, s, a[0])]; }, a => (+a[1] || 6.4) + .1],
    점자표: [3.5, (X, Y, w, h, c) => { const row = (t, O, y, n) => [T(X, y, 1.2, .28, t, { s: 12, b: 1 })].concat(Object.entries(O).flatMap(([k, v], i) => { const q = w / n, x = X + (i % n) * q, yy = y + .34; return [T(x, yy, .3, .5, k, { s: 13, b: 1, va: 'm' })].concat(cell(x + .27, yy + .02, .13, v.split('').map(Number))); })); return row('첫소리', BR, Y, 14).concat(row('모음', BV, Y + .95, 14), row('받침', BF, Y + 1.9, 14), [T(X, Y + 2.82, w, .3, '첫소리 ㅇ은 쓰지 않아요. 된소리는 앞에 6점을 먼저 찍어요.', { s: 12, c: SUB }), T(X, Y + 3.13, w, .3, '점 번호: 왼쪽 위부터 1, 2, 3, 오른쪽 위부터 4, 5, 6', { s: 12, c: SUB })]); }],
    점자칸: [1.7, (X, Y, w, h, c, a) => { const n = +a[0]; return Array.from({ length: n }, (_, i) => { const q = w / n, x = X + q * i; return [R(x + .05, Y, q - .1, 1.6, W, { st: OUT, lw: 1.3 })].concat([1, 2, 3, 4, 5, 6].map(k => E(x + q / 2 + (k > 3 ? .1 : -.32), Y + .22 + ((k - 1) % 3) * .42, .22, .22, W, { st: CUT, lw: 1 }))); }).flat(); }],
    모스표: [2.5, (X, Y, w) => Object.entries(MO).flatMap(([k, v], i) => { const q = w / 5, x = X + (i % 5) * q, y = Y + Math.floor(i / 5) * .5; let u = x + .34; return [T(x, y, .3, .4, k, { s: 15, b: 1, va: 'm' })].concat([...v].map(s => { const o = s === '.' ? E(u, y + .15, .1, .1, OUT) : R(u, y + .16, .19, .08, OUT); u += s === '.' ? .15 : .24; return o; })); })],
    말풍선: [6.9, (X, Y, w, h, c, a) => { const L = semi(a[0]), k = 6.8 / L.length; return L.flatMap((s, i) => [E(X + (i % 2 ? w - 1.1 : .1), Y + k * i + k / 2 - .5, 1, 1, W, { st: OUT, lw: 1.5 }), T(X + (i % 2 ? w - 1.05 : .15), Y + k * i + k / 2 - .5, .9, 1, s, { s: 12, b: 1, al: 'c', va: 'm' }), R(X + (i % 2 ? 0 : 1.4), Y + k * i + .06, w - 1.4, k - .18, W, { r: .2, st: OUT, lw: 1.6 })]); }],
    식판: [4.5, (X, Y, w, h, c, a) => { const L = a[0] ? semi(a[0]) : ['반찬', '반찬', '반찬', '밥', '국']; return [R(X, Y, w, 4.4, '#F3ECE0', { r: .3, st: OUT, lw: 2 })].concat([[.2, .2, 2.05, 1.8], [2.49, .2, 2.05, 1.8], [4.78, .2, 2.05, 1.8], [.2, 2.2, 3.2, 2], [3.6, 2.2, 3.23, 2]].flatMap(([x, y, a1, b], i) => [R(X + x, Y + y, a1, b, W, { r: .25, st: OUT, lw: 1.5 }), T(X + x + .12, Y + y + .08, a1 - .2, .3, L[i] || '', { s: 12, b: 1 })])); }],
    /* 손가락 다섯 : 손 도안에 이름표 */
    손: [6.6, (X, Y, w, h, c, a) => [I(X + (w - 6.6) / 2, Y - .4, 6.6, 6.6, 'handline'), T(X, Y + 6.1, w, .4, a[0], { s: 15, b: 1, al: 'c', va: 'm' })]],
    /* 지도 자리들: 이름=가로%,세로% ; ... 점선으로 이어요 */
    길: [5.4, (X, Y, w, h, c, a) => { const L = semi(a[0]).map(s => { const [n, p] = s.split('='), [u, v] = p.split(',').map(Number); return [n, X + w * u / 100, Y + 5.2 * v / 100]; }); return [R(X, Y, w, 5.3, c.tint, { st: OUT, lw: 1.6 })].concat(a[1] === '점만' ? [] : L.slice(1).map((q, i) => LN(L[i][1], L[i][2], q[1], q[2], OUT, { lw: 1.5, dash: 1 })), L.flatMap(([n, u, v]) => [E(u - .16, v - .16, .32, .32, W, { st: OUT, lw: 1.8 }), T(u - .9, v + .18, 1.8, .3, n, { s: 12, b: 1, al: 'c', va: 'm' })])); }],
    /* 동그라미 가로x세로 | 이름들 */
    동그라미: [8, (X, Y, w, h, c, a) => { const [n, m] = a[0].split('x').map(Number), L = a[1] ? semi(a[1]) : [], q = w / n, k = 7.9 / m, d = Math.min(q - .12, k - .42); return Array.from({ length: n * m }, (_, i) => { const x = X + (i % n) * q + (q - d) / 2, y = Y + Math.floor(i / n) * k; return [E(x, y, d, d, W, { st: OUT, lw: 1.6 }), T(X + (i % n) * q, y + d + .04, q, .3, L[i] || i + 1, { s: 12, b: 1, al: 'c', va: 'm' })]; }).flat(); }],
    /* 윷판 */
    윷판: [6.9, (X, Y, w) => { const s = 6.4, x = X + (w - s) / 2, p = []; for (let i = 0; i < 5; i++) p.push([i, 0], [5, i], [5 - i, 5], [0, 5 - i]); [1, 2, 3, 4].forEach(i => { if (i === 1 || i === 4) p.push([i === 1 ? 1 : 4, i === 1 ? 1 : 4], [i === 1 ? 4 : 1, i === 1 ? 1 : 4]); else p.push([i === 2 ? 1.75 : 3.25, i === 2 ? 1.75 : 3.25], [i === 2 ? 3.25 : 1.75, i === 2 ? 1.75 : 3.25]); }); p.push([2.5, 2.5]); const g = (s - .7) / 5, at = (a, b) => [x + .35 + a * g, Y + .4 + b * g], L = (a, b, c, d) => LN(...at(a, b), ...at(c, d), CUT, { lw: 1.4 }); return [L(0, 0, 5, 0), L(5, 0, 5, 5), L(5, 5, 0, 5), L(0, 5, 0, 0), L(0, 0, 5, 5), L(5, 0, 0, 5)].concat(p.map(([a, b]) => { const [u, v] = at(a, b), k = (a % 5 === 0 && b % 5 === 0) || (a === 2.5 && b === 2.5) ? .36 : .25; return E(u - k, v - k, 2 * k, 2 * k, W, { st: OUT, lw: 1.8 }); }), [T(at(5, 5)[0] - .4, at(5, 5)[1] - .2, .8, .4, '출발', { s: 11, b: 1, al: 'c', va: 'm' })]); }]
  };

  /* ── 슬라이드 줄 ── */
  function slides(L, x, a) {
    const vs = VOF(a, x.lv).m; return L.flatMap(s => {
      const m = s.match(/^(\S+)\s*(.*)$/s), k = m[1], f = bar(m[2]);
      if (k === 'V') return vs.map((v, i) => ['vd', v, semi(tri(a.look[i] || a.look[0] || '새로 알게 된 것 하나; 더 궁금해진 것 하나')[band(x)]).slice(0, 3)]);
      if (k === 'q' || k === 'big') return [[k, nl(f[0]), f[1] ? nl(f[1]) : null, f[2] || undefined]];
      if (k === 'st') return [['st', f[0], f.slice(1).map(nl)]];
      if (k === 'cd') return [['cd', f[0], f.slice(1).map(q => { const p = pair(q); return p[1] ? p : [p[0]]; })]];
      if (k === 'eg') { const p = pair(f[1]), q = pair(f[2]); return [['eg', f[0], semi(p[1]), semi(q[1]), p[0], q[0]]]; }
      if (k === 'ab') { const p = pair(f[1]), q = pair(f[2]); return [['eg', f[0], semi(p[1]), semi(q[1]), p[0], q[0], 1]]; }
      if (k === 'tb') return [['tb', f[0], semi(f[1]), f.slice(2).map(semi)]];
      if (k === 'vs') return [['vs', nl(f[0]), nl(f[1]), f[2]]];
      if (k === 'tm') { const q = f[0].match(/^(\d+)\s+(.*)$/); return [['tm', +q[1], q[2], f[1]]]; }
      if (k === 'ox') return ox(nl(f[0]), f[1] === 'O', f[2]);
      throw Error(a.id + ' 모르는 슬라이드: ' + s);
    });
  }
  /* ── 활동지 줄 ── */
  function block(s, id) {
    const m = s.match(/^(\S+)\s*(.*)$/s), k = m[1], f = bar(m[2]);
    if (F[k]) { const [h, fn, hf] = F[k]; return ['fix', hf ? hf(f) : h, (X, Y, w, hh, c) => fn(X, Y, w, hh, c, f)]; }
    if (k === '줄') return ['ln', nl(f[0]), +f[1] || 2];
    if (k === '줄둘') return ['row', [['ln', f[0], +f[2] || 3], ['ln', f[1], +f[2] || 3]]];
    if (k === '칸') return ['box', nl(f[0]), +f[1] || 2];
    if (k === '칸둘') return ['row', [['box', nl(f[0]), +f[2] || 2], ['box', nl(f[1]), +f[2] || 2]]];
    if (k === '표') { const hd = semi(f[0]), ws = (f[f.length - 1].match(/^너비 (.+)$/) || [])[1], R0 = ws ? f.slice(1, -1) : f.slice(1), n = R0.length === 1 && /^\d+$/.test(R0[0]) ? +R0[0] : R0.map(semi); return ['tb', hd, n, ws ? ws.split(' ').map(Number) : hd.map(() => 1), 1]; }
    if (k === '확인') return ['ck', f];
    if (k === '글') return ['p', nl(f[0]), 14];
    if (k === '격자') { const [n, q] = f[0].split('x').map(Number); return ['grid', n, q, f[1] ? semi(f[1]).map(nl) : []]; }
    if (k === '빙고') { const [n, q] = f[0].split('x').map(Number); return ['grid', n, q, f[1] ? semi(f[1]).map(nl) : [], 'mid', 15]; }
    if (k === '카드') { const [n, q] = f[0].split('x').map(Number), L = f.slice(1).map(z => { const p = pair(z); return p[1] || /: *$/.test(z) ? [p[0].replace(/: *$/, ''), p[1]] : p[0]; }); while (L.length < n * q && L.length) L.push(null); return ['cut', n, q, L, { s: 16, us: 20, top: .6, al: 'c' }]; }
    throw Error(id + ' 모르는 활동지: ' + s);
  }
  window.LES = (t) => {
    String.raw(t).split(/\n@\s*/).slice(1).forEach(src => {
      const L = src.split('\n').map(s => s.trim()).filter(Boolean), [id, day, img, col, sub, min] = bar(L[0]), [md, nth] = day.split('.'), [m, d] = md.split('/').map(Number), r = LIST.filter(q => q[1] === m && q[2] === d)[(nth || 1) - 1]; if (!r) throw Error(id + ' 날짜 없음');
      const o = { sl: [], ws: [], flow: [], ans: [], tip: [], look: [], v: { l: [[], [], []], long: [[], [], []] }, prep: '', say: '' };
      L.slice(1).forEach(s => {
        const g = s.match(/^(준비|말|팁|영상|긴|찾기|흐름|답)\s+(.*)$/); if (g) { const [, k, v] = g; if (k === '준비') o.prep = v; else if (k === '말') o.say = v; else if (k === '팁') o.tip.push(...bar(v)); else if (k === '영상') o.v.l = keys(v); else if (k === '긴') o.v.long = keys(v); else if (k === '찾기') o.look.push(v); else if (k === '흐름') o.flow = bar(v).map(q => { const p = q.match(/^(\S+)\s+(.*)$/); return [p[1] + '분', p[2]]; }); else o.ans.push(...(/^\d\d>/.test(v) ? bar(v.slice(3)).map(z => v.slice(0, 3) + z) : bar(v))); return; }
        if (/^#/.test(s) || /^\d\d>\s*#/.test(s)) o.ws.push({ h: s, b: [] }); else if (o.ws.length) o.ws[o.ws.length - 1].b.push(s); else o.sl.push(s);
      });
      const miss = [].concat(...o.v.l, ...o.v.long).filter(k => !VID[k]); if (miss.length) throw Error(id + ' 영상 없음: ' + miss);
      act(id, [m, d], r[4], img, r[5], r[6].replace(/([^.])$/, '$1.'), +min, {
        col: [col, FL[col]], g: GR[r[9]], sub: sub.split(','), prep: o.prep, say: o.say, tip: o.tip, v: o.v, look: o.look, noVid: !o.v.l.some(q => q.length),
        s: x => slides(pick(o.sl, x), x, ACTS.find(q => q.id === id)),
        w: x => o.ws.map(q => { const h = pick([q.h], x)[0]; if (!h) return null; const f = h.match(/^#(\*?)(-?)\s*(.*)$/), [t, g] = bar(f[3]); return { t, g, once: f[1] ? 1 : 0, noName: f[2] ? 1 : 0, b: pick(q.b, x).map(z => block(z, id)) }; }).filter(Boolean).concat(tch(ACTS.find(q => q.id === id), x, o.flow, pick(o.ans, x)))
      });
    });
  };
  /* 영상 목록 한 줄: 이름표|주소|제목|채널|분:초 */
  window.VIDS = t => String.raw(t).trim().split('\n').forEach(s => { const [k, id, title, by, l] = s.split('|'), [a, b] = l.split(':').map(Number); VID[k] = { id, t: title, by, s: a * 60 + b, url: 'https://www.youtube.com/watch?v=' + id, len: (a ? a + '분' : '') + (b ? ' ' + b + '초' : '') }; });
})();

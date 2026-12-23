/* 화면, 명단, 내려받기 */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const KEY = 'gyegi-kit-v1', { S, sheet } = LAY;
  const SAMPLE = '강다온 고은호 김하늘 김시우 나예린 류지안 문서준 박소율 배도현 서아인 손유찬 신채원 안지호 오하린 유건우 윤슬기 이도윤 이서아 장민재 정루아 조은성 차나윤 최이든 한별'.split(' ');
  let st = { set: { school: '', grade: '', cls: '', teacher: '', open: '2027-03-02', named: false, font: 'LeeSeoyun', fv: 0 }, roster: '', f: {}, v: {}, seed: {}, pack: [], lv: 0, sync: false, at: 0 };
  const take = o => { if (o && typeof o === 'object') st = Object.assign(st, o, { set: Object.assign(st.set, o.set) }); };
  try { take(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
  const old = () => { if (!st.set.fv || !/^(LeeSeoyun|맑은 고딕)$/.test(st.set.font)) { st.set.font = 'LeeSeoyun'; st.set.fv = 1; } }; old();
  let cloud = null, ct;
  function save() { st.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } if (st.sync && cloud) { clearTimeout(ct); ct = setTimeout(() => cloud.set({ json: JSON.stringify(st), at: st.at }).catch(() => toast('클라우드에 저장하지 못했어요. 이 컴퓨터에는 저장됐어요.')), 900); } }
  let tt; function toast(m, ms) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, ms || 2800); }

  /* 명단 읽기: "1 김하늘", "김하늘", 표에서 복사한 줄, 쉼표로 이은 이름 */
  function parse(txt) {
    const out = [];
    String(txt || '').split(/\n/).forEach(line => {
      const parts = /[,，]/.test(line) ? line.split(/[,，]/) : [line];
      parts.forEach(p => {
        p = p.trim(); if (!p || /^(번호|이름|성명|순)/.test(p)) return;
        const m = p.match(/^(\d{1,2})\s*[.):\t ]?\s*(.*)$/); let no = m ? +m[1] : 0, rest = (m ? m[2] : p).trim();
        let c = rest.split('\t').map(s => s.trim()).filter(Boolean); if (c.length === 1) { c = rest.replace(/(^|\s)([가-힣])\s+(?=[가-힣]{1,3}(\s|$))/, '$1$2').split(/\s+/); if (c.length > 1 && !/^(남|여|남자|여자)$/.test(c[1]) && !/[가-힣]/.test(rest)) c = [rest]; else if (c.length > 1 && c.every(t => /^[가-힣]{2,4}$/.test(t)) && !no && !/^(남자|여자)$/.test(c[1])) { c.forEach(n => out.push([0, n])); return; } }
        const nm = c.find(t => /^[가-힣]{2,6}$/.test(t) && !/^(남자|여자)$/.test(t)) || c[0]; if (nm && !/^\d+$/.test(nm)) out.push([no, nm.slice(0, 20)]);
      });
    });
    let last = 0; return out.map(([n, name]) => ({ no: last = n || last + 1, name }));
  }
  window.__parse = parse;
  const roster = () => { const r = parse(st.roster); return r.length ? r : SAMPLE.map((name, i) => ({ no: i + 1, name })); }, isSample = () => !parse(st.roster).length;

  /* 활동에 넘길 재료 */
  const cat = a => colOf(a), A = id => ACTS.find(a => a.id === id);
  function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ctx(a) {
    const s = st.set, R = roster(), gr = st.lv || +s.grade || Math.min(Math.max(3, a.g[0]), a.g[1]), seed = (st.seed[a.id] || 1) * 7919, short = [s.grade && s.grade + '학년', s.cls && s.cls + '반'].filter(Boolean).join(' ');
    return { set: s, R, N: R.map(p => p.name), lv: gr, G: (lo, hi) => gr <= 2 ? lo : hi, v: st.v[a.id] || 0, b(k) { return a.bank[(this.v + k) % a.bank.length]; },
      f: k => { const d = (a.f || []).find(q => q[0] === k), o = st.f[a.id]; return o && k in o ? o[k] : d ? d[2] : ''; },
      shuf: (L, salt) => { const r = rng(seed + (salt || 0) * 131), o = L.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
      cls: { short, full: [s.school, short].filter(Boolean).join(' '), doc: [s.school, short].filter(Boolean).join('  ') || ' ' } };
  }
  function deck(a) {
    const x = ctx(a), c = Object.assign({}, cat(a), { img: a.img }), L = [S.cover(c, a, [eventOf(a), x.cls.full].filter(Boolean).join(', '))].concat(a.s(x).map(([k, ...r], i) => S[k](Object.assign({}, c, { i, day: a.day[1] }), ...r)));
    L.forEach(p => { p.w = EN.SL.w; p.h = EN.SL.h; }); L[0].note = (a.say ? '여는 말: ' + a.say + '\n\n' : '') + '걸리는 시간: ' + a.min + '분\n준비: ' + a.prep + '\n\n' + a.tip.map(t => '• ' + t).join('\n') + '\n\n영상\n' + (v => v.m.concat(v.l).map(q => `${q.t} (${q.by}, ${q.len}) ${q.url}`).join('\n'))(VOF(a, x.lv)); return L;
  }
  /* 1, 2학년은 줄 수를 줄여 글씨 쓸 칸을 넓혀요 */
  const wide = b => b[0] === 'row' ? [b[0], b[1].map(wide)].concat(b.slice(2)) : b[0] === 'ln' && b[2] > 1 ? ['ln', b[1], Math.ceil(b[2] * .6)] : b;
  const canName = a => !a.must && (!a.teacher || a.each);
  function sheets(a, named) {
    const x = ctx(a), c = cat(a), per = a.must || (named && canName(a)), mk = (s, w) => sheet(c, a, x.lv <= 2 && s.b && !s.doc && !a.teacher ? Object.assign({}, s, { b: s.b.map(wide) }) : s, w, x.cls);
    if (!per) return a.w(x, null, 0).map(s => mk(s, null));
    const out = []; let once = []; x.R.forEach((p, i) => { const L = a.w(x, p, i); L.filter(s => !s.once).forEach(s => out.push(mk(s, p))); if (!i) once = L.filter(s => s.once).map(s => mk(s, null)); }); return out.concat(once);
  }
  window.__deck = deck; window.__sheets = sheets; window.__st = () => st;

  /* 저장 */
  let dl; const dlp = window.claude && claude.use ? claude.use('downloads').then(d => dl = d).catch(() => { }) : null;
  const fn = s => s.replace(/[^가-힣A-Za-z0-9 ._()-]/g, '').replace(/\s+/g, '_');
  async function give(name, blob) {
    if (dlp && !dl) await Promise.race([dlp, new Promise(r => setTimeout(r, 4000))]);
    if (dl) { try { await dl.save({ filename: name, data: blob }); toast('저장했어요: ' + name); } catch (e) { toast({ declined: '저장을 취소했어요.', rate_limited: '저장 창이 이미 열려 있어요. 잠시 뒤 다시 눌러 주세요.', host_unavailable: '이 앱에서는 저장이 안 돼요. 컴퓨터 브라우저에서 열어 주세요.' }[e && e.code] || '여기서는 파일을 저장할 수 없어요. 컴퓨터에서 다시 열어 주세요.', 5000); } return; }
    const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = name; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('내려받기를 시작했어요: ' + name);
  }
  async function make(ids, kind) {
    const L = ids.map(A), base = '계기교육_' + (L.length === 1 ? fn(L[0].n) : `묶음_${L.length}가지`), step = m => toast(m, 60000), files = [];
    const P = kind === 'pdf' || kind === 'wppt' ? [] : L.flatMap(deck), W = kind === 'ppt' ? [] : L.flatMap(a => sheets(a, st.set.named));
    step('만드는 중이에요'); await EN.ready(P.concat(W)); 
    if (P.length) { step(`수업 PPT ${P.length}쪽 만드는 중`); files.push([base + '_수업.pptx', await EN.pptx(P, EN.SL, L[0].n, st.set.font)]); }
    if (kind === 'pdf' || kind === 'all') files.push([base + '_활동지.pdf', await EN.pdf(W, (i, n) => i % 5 && i !== n || step(`활동지 ${i}/${n}쪽 만드는 중`))]);
    if (kind === 'wppt' || kind === 'all') { step('수정용 활동지 만드는 중'); const wide = W.filter(p => p.w > p.h), tall = W.filter(p => p.w <= p.h); if (tall.length) files.push([base + '_활동지_수정용.pptx', await EN.pptx(tall, EN.A4, L[0].n + ' 활동지', st.set.font)]); if (wide.length) files.push([base + '_활동지_수정용_가로.pptx', await EN.pptx(wide, { w: EN.A4.h, h: EN.A4.w }, L[0].n + ' 활동지', st.set.font)]); }
    if (files.length === 1) return give(...files[0]);
    const z = new JSZip(); files.forEach(([n, b]) => z.file(n, b)); step('한 파일로 묶는 중'); await give(base + '.zip', await z.generateAsync({ type: 'blob' }));
  }
  window.__make = make;
  async function run(btn, ids, kind) { const bs = $$('[data-dl]'); bs.forEach(b => b.disabled = true); try { await new Promise(r => setTimeout(r, 30)); await make(ids, kind); } catch (e) { console.error(e); toast('만들다가 문제가 생겼어요. 한 번 더 눌러 주세요.', 5000); } bs.forEach(b => b.disabled = false); }

  /* 화면 조각 */
  const main = $('#main'), img = n => `<img src="art/${n}.png" alt="" width="480" height="480">`, WD = '일월화수목금토';
  const gl = a => a.g[0] === 1 && a.g[1] === 6 ? '모든 학년' : a.g[0] === a.g[1] ? a.g[0] + '학년' : `${a.g[0]}~${a.g[1]}학년`, fit = a => !st.lv || a.g[0] <= st.lv && st.lv <= a.g[1];
  const lvBar = () => `<div class="lv" role="group" aria-label="학년">${[0, 1, 2, 3, 4, 5, 6].map(i => `<button data-lv="${i}" aria-pressed="${i === st.lv}"${i ? ` aria-label="${i}학년"` : ''}>${i || '모든 학년'}</button>`).join('')}</div>`;
  const SV = p => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${p}"/></svg>`;
  const pickB = id => { const on = st.pack.includes(id); return `<button class="pick ${on ? 'on' : ''}" data-pick="${id}" aria-pressed="${on}" aria-label="${esc(A(id).n)} ${on ? '빼기' : '담기'}">${SV(on ? 'M3 10l5 5 9-11' : 'M10 3v14M3 10h14')}</button>`; };
  function head() { $('#cnt').textContent = st.pack.length; const r = parse(st.roster); $('#bRoster').textContent = r.length ? `명단 ${r.length}명` : '우리 반 명단'; }

  /* 리스트 한 줄: [해, 달, 일, 무슨 날, 구분, 제목, 활동, 우선, 좋은 날, 학년, 시간] */
  const dt = r => new Date(r[0], r[1] - 1, r[2] || 1), today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const LG = { '전체': [1, 6], '고': [5, 6], '저·중': [1, 4], '중·고': [3, 6] }, lg = r => ({ g: LG[r[9]] || [1, 6] });
  const same = r => a => a.day[0] === r[1] && a.day[1] === r[2], madeOf = r => ACTS.find(a => same(r)(a) && a.n === r[5]) || (L => L.length === 1 && LIST.filter(q => q[1] === r[1] && q[2] === r[2]).length === 1 ? L[0] : null)(ACTS.filter(same(r)));
  const eventOf = a => (LIST.find(r => madeOf(r) === a) || [])[3] || a.kind;
  const dayS = (r, m) => r[2] ? (m ? r[1] + '/' : '') + r[2] : (m ? r[1] + '월' : '한 달');
  function line(r) { const a = madeOf(r); return a ? `<div class="li" style="--p:${cat(a).pop}"><b>${dayS(r, 1)}</b><span class="ic">${img(a.img)}</span><div><a href="#a-${a.id}">${esc(a.n)}</a><small>${esc(r[3])}, ${gl(a)}</small></div>${pickB(a.id)}</div>` : ''; }

  /* 한 달: 그림으로 고르기. 한 칸에 그림, 날짜, 제목만 둬요 */
  let mon = 0;
  function first() { const t = today(), n = LIST.find(r => r[2] && dt(r) >= t) || LIST[0]; return n[1]; }
  const upNext = () => { const t = today(), s = new Date(2027, 2, 1); if (t < s) return null; const r = LIST.filter(q => q[2] && dt(q) >= t && madeOf(q) && fit(madeOf(q))).sort((p, q) => dt(p) - dt(q))[0]; return r && madeOf(r); };
  function monthView(m) {
    if (!CATS[m - 1]) m = 3; mon = m;
    const L = LIST.filter(r => r[1] === m).map(r => [r, madeOf(r)]).filter(([, a]) => a && fit(a)).sort((p, q) => p[0][2] - q[0][2]), nx = upNext(), ids = L.map(([, a]) => a.id);
    main.innerHTML = `<div class="hd"><h1>${m}월 <small>수업 ${L.length}가지</small></h1>${lvBar()}</div>
      <div class="gal">${L.map(([r, a]) => `<article class="t${a === nx ? ' next' : ''}" style="--p:${cat(a).pop}"><span class="pc">${img(a.img)}</span><p><b>${r[2] ? r[2] + '일' : '한 달'}</b>${r[2] ? `${WD[dt(r).getDay()]}, ${esc(r[3])}` : '내내'}</p><h2><a href="#a-${a.id}">${esc(a.n)}</a></h2>${pickB(a.id)}</article>`).join('')}</div>
      <div class="more"><span>묶어서 받기</span><button class="b" data-dl="all" data-ids="${ids.join()}">${m}월 모두</button>${SETS.map((s, i) => { if (s.m !== m) return ''; const n = s.ids.filter(q => fit(A(q))); return n.length > 1 ? `<button class="b" data-set="${i}">${esc(s.n.replace(/^\d+월 /, ''))} ${n.length}가지</button>` : ''; }).join('')}</div>`;
  }
  function packView() {
    const L = st.pack.map(A).filter(Boolean);
    main.innerHTML = `<section class="sec"><div class="sh"><h2>담은 수업 ${L.length}가지</h2>${L.length ? `<button class="b" id="clr">모두 비우기</button><button class="b" data-dl="pdf" data-ids="${st.pack}">활동지 PDF만</button><button class="b" data-dl="ppt" data-ids="${st.pack}">PPT만</button><button class="b k" data-dl="all" data-ids="${st.pack}">한 번에 받기</button>` : ''}</div>${L.length ? L.map((a, i) => `<div class="li" style="--p:${cat(a).pop}"><b>${a.day[1] ? a.day.join('/') : a.day[0] + '월'}</b><span class="ic">${img(a.img)}</span><div><a href="#a-${a.id}">${esc(a.n)}</a><small>${esc(eventOf(a))}, ${a.min}분</small></div><div class="do"><button class="pick" data-mv="${i},-1" aria-label="위로">${SV('M10 17V4M4 10l6-6 6 6')}</button><button class="pick" data-mv="${i},1" aria-label="아래로">${SV('M10 3v13M4 10l6 6 6-6')}</button>${pickB(a.id)}</div></div>`).join('') + '<p class="note">이 순서대로 PPT 하나, 활동지 하나로 이어져요.</p>' : `<p class="note" style="padding-bottom:1rem">수업 그림에서 더하기를 누르면 여기에 모여요. 묶음으로 시작해도 좋아요.</p><div class="row">${SETS.map((s, i) => s.m !== (mon || 3) ? '' : `<button class="b" data-set="${i}">${esc(s.n)}</button>`).join('')}</div>`}</section>`;
  }

  const vL = (q, k) => `<a class="yt" href="${q.url}" target="_blank" rel="noopener">${img('film')}<span><b>${esc(q.t)}</b><small>${esc(q.by)}</small></span><em><small>${k}</small>${q.len}</em></a>`;
  let cur, slides = [], io;
  function actView(id) {
    const a = A(id); if (!a) return monthView(3); cur = a; const c = cat(a), lv = ctx(a).lv, v = VOF(a, lv), F = ACTS.filter(q => fit(q) || q === a), k = F.indexOf(a), on = st.pack.includes(id), go = (q, t) => q ? `<a class="b t" href="#a-${q.id}">${t}: ${esc(eventOf(q))}</a>` : ''; mon = a.c;
    main.innerHTML = `<div class="dh" style="--p:${c.pop}"><div><p>${a.day[1] ? `${a.day[0]}월 ${a.day[1]}일 ${WD[new Date(a.day[0] > 2 ? 2027 : 2028, a.day[0] - 1, a.day[1]).getDay()]}요일` : a.day[0] + '월 내내'}, ${esc(eventOf(a))}</p><h1>${esc(a.n)}</h1><p>${esc(a.d)}</p><div class="row"><button class="b k" id="play">수업 시작</button><button class="b" data-dl="all" data-ids="${id}">PPT와 활동지 받기</button><button class="b ${on ? 'on' : ''}" data-pickw="${id}">${on ? '담았어요' : '담기'}</button></div></div>${img(a.img)}</div>
      <div class="bar">${lvBar()}<nav aria-label="다른 수업">${go(F[k - 1], '앞')}${go(F[k + 1], '다음')}</nav></div>
      <div class="det"><div>${st.lv ? '' : `<p class="note">지금은 ${lv <= 2 ? '1·2' : lv <= 4 ? '3·4' : '5·6'}학년용으로 보여요. 학년을 고르면 영상, 수업 화면, 활동지가 바뀌어요.</p>`}${st.lv && !fit(a) ? `<p class="note">이 수업은 ${gl(a)}용이에요. ${st.lv}학년에는 맞지 않을 수 있어요.</p>` : ''}
      <div class="sub"><h3>수업 화면 <small id="sn"></small></h3><div class="row">${a.rnd ? '<button class="b" id="mix">다시 섞기</button>' : ''}</div></div>${a.bank ? `<div class="row" style="padding-bottom:.75rem"><label class="fld" style="margin:0;flex:1 1 16rem">${esc(a.bankName)} ${a.bank.length}개 가운데 고르기<select id="bank">${a.bank.map((b, i) => `<option value="${i}">${i + 1}. ${esc(b)}</option>`).join('')}</select></label><button class="b" id="nx">다음 질문</button><button class="b" id="rd">아무거나</button></div>` : ''}<div class="reel" id="r1"></div>
      <div class="sub"><h3>영상</h3></div>${v.m.map(q => vL(q, '수업용')).join('')}${v.l.map(q => vL(q, '연차시용')).join('')}${v.m.length ? '' : `<p class="note">${a.noVid ? '이 수업은 영상 없이 해요.' : '이 학년에 맞춘 영상은 없어요. 다른 학년을 골라 보세요.'}</p>`}
      <div class="sub"><h3>${a.teacher ? '인쇄물' : '활동지'} <small id="wn"></small></h3>${canName(a) ? '<label class="ck"><input type="checkbox" id="nm"> 이름 넣어 한 명씩</label>' : ''}</div><p class="note" id="smp" style="padding:0 0 .75rem" hidden>지금은 예시 이름이에요. 우리 반 명단에 이름을 넣으면 바뀌어요.</p><div class="reel" id="r2"></div></div>
      <aside>${a.f ? `<section><h3>우리 반에 맞게</h3>${a.f.map(([k, l, , o]) => `<label class="fld">${esc(l)}${o ? `<select id="f-${id}-${k}" data-f="${k}">${o.map(v => `<option>${esc(v)}</option>`).join('')}</select>` : `<textarea id="f-${id}-${k}" data-f="${k}" rows="2"></textarea>`}</label>`).join('')}<button class="b" id="undo">처음 내용으로</button></section>` : ''}
      <section><h3>준비</h3><p>${esc(a.prep)}</p><p><small>${gl(a)}, ${a.min}분${a.sub ? ', ' + a.sub.join('·') : ''}</small></p>${a.say ? `<h3>여는 말</h3><p>${esc(a.say)}</p>` : ''}<h3>도움말</h3><ul>${a.tip.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section><section><h3>따로 받기</h3><div class="row"><button class="b" data-dl="ppt" data-ids="${id}">수업 PPT만</button><button class="b" data-dl="pdf" data-ids="${id}">활동지 PDF만</button><button class="b" data-dl="wppt" data-ids="${id}">고쳐 쓰는 활동지 PPT</button></div></section></aside></div>`;
    if (a.bank) { const s = $('#bank'), go = v => { st.v[id] = v % a.bank.length; s.value = st.v[id]; save(); paint(); }; s.value = st.v[id] || 0; s.onchange = () => go(+s.value); $('#nx').onclick = () => go((st.v[id] || 0) + 1); $('#rd').onclick = () => go(Math.floor(Math.random() * a.bank.length)); }
    if (a.rnd) $('#mix').onclick = () => { st.seed[id] = (st.seed[id] || 1) + 1; save(); paint(); toast('새로 섞었어요'); };
    if ($('#nm')) { $('#nm').checked = st.set.named; $('#nm').onchange = e => { st.set.named = e.target.checked; save(); paint(); }; }
    const x = ctx(a); let ft; $$('[data-f]').forEach(t => { t.value = x.f(t.dataset.f); t.oninput = () => { (st.f[id] = st.f[id] || {})[t.dataset.f] = t.value; save(); clearTimeout(ft); ft = setTimeout(paint, 450); }; });
    if ($('#undo')) $('#undo').onclick = () => { delete st.f[id]; save(); actView(id); };
    $('#play').onclick = () => present(0); paint();
  }
  let pt = 0;
  async function paint() {
    const a = cur, my = ++pt; let D, W; await EN.ready([]); if (my !== pt || cur !== a) return; D = deck(a); W = sheets(a, st.set.named); await EN.ready(D.concat(W)); if (my !== pt || cur !== a || !$('#r1')) return; slides = D;
    $('#sn').textContent = D.length + '쪽'; $('#smp').hidden = !(st.set.named && canName(a) && isSample()); $('#wn').textContent = `${W.length}쪽` + (W.length > 6 ? ' (앞 6쪽 미리 보기)' : ''); if (io) io.disconnect();
    const jobs = new Map(); io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && jobs.has(e.target)) { EN.draw(e.target, jobs.get(e.target), e.target.className === 'sl' ? 1000 : 780); jobs.delete(e.target); } }), { rootMargin: '300px' });
    [['#r1', D, 'sl'], ['#r2', W.slice(0, 6), 'sh']].forEach(([q, L, k]) => { const r = $(q), sc = r.scrollLeft; r.replaceChildren(...L.map((p, i) => { const v = document.createElement('canvas'); v.className = k; v.width = 100; v.height = Math.round(100 * p.h / p.w); v.setAttribute('role', k === 'sl' ? 'button' : 'img'); v.setAttribute('aria-label', EN.textOf(p)); if (k === 'sl') { v.tabIndex = 0; v.onclick = () => present(i); v.onkeydown = e => { if (e.key === 'Enter') { e.stopPropagation(); present(i); } }; } jobs.set(v, p); return v; })); r.scrollLeft = sc; [...r.children].forEach(v => io.observe(v)); });
  }

  /* 크게 띄우기 */
  const show = $('#show'); let pi = 0, iv;
  function present(i) {
    pi = i; show.hidden = false; show.innerHTML = '<canvas></canvas><div class="ctl"><a class="b" id="vb" target="_blank" rel="noopener">영상 열기</a><button class="b" data-k="t" id="tb">시작</button><button class="b" data-k="-1">앞</button><button class="b" data-k="1">다음</button><button class="b" data-k="x">닫기</button></div>';
    show.onclick = e => { if (e.target.id === 'vb' || e.target.classList.contains('ctl')) return; const k = e.target.dataset.k; if (k === 'x') close(); else if (k === 't') timer(); else step(k ? +k : 1); }; try { const p = show.requestFullscreen && show.requestFullscreen(); p && p.catch(() => { }); } catch (e) { } page();
  }
  function page() { clearInterval(iv); iv = 0; const p = slides[pi], w = Math.min(innerWidth, innerHeight * 16 / 9); EN.draw($('canvas', show), p, Math.max(960, Math.min(1920, w * (devicePixelRatio || 1)))); $('#tb').hidden = !p.timer; $('#vb').hidden = !p.href; if (p.href) $('#vb').href = p.href; $('#tb').textContent = '시작'; }
  function step(d) { const n = pi + d; if (n < 0) return; if (n >= slides.length) return toast('마지막 화면이에요'); pi = n; page(); }
  let left; function timer() { const p = slides[pi]; if (iv) { clearInterval(iv); iv = 0; $('#tb').textContent = '이어서'; return; } if ($('#tb').textContent === '시작') left = p.timer; $('#tb').textContent = '멈춤'; const c = $('canvas', show); const tick = () => { const ti = p.ops.findIndex(z => z.tm), o = p.ops[ti], q = Object.assign({}, p, { ops: p.ops.slice() }); q.ops[ti] = EN.T(o.x, o.y, o.w, o.h, left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '끝!', { s: 170, b: 1, al: 'c', va: 'm', lh: 1.05 }); EN.draw(c, q, c.width); if (left <= 0) { clearInterval(iv); iv = 0; $('#tb').textContent = '시작'; ding(); } left--; }; iv = setInterval(tick, 1000); tick(); }
  function ding() { try { const x = new AudioContext(); [880, 660, 1046].forEach((f, i) => { const o = x.createOscillator(), g = x.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.2, x.currentTime + i * .25); g.gain.exponentialRampToValueAtTime(.001, x.currentTime + i * .25 + .4); o.connect(g).connect(x.destination); o.start(x.currentTime + i * .25); o.stop(x.currentTime + i * .25 + .4); }); } catch (e) { } }
  function close() { clearInterval(iv); iv = 0; show.hidden = true; if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); }
  document.addEventListener('fullscreenchange', () => { if (!show.hidden) setTimeout(() => iv || page(), 60); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!show.hidden) close(); $('#dlg').hidden = true; } if (show.hidden || e.target.closest('.ctl') && (e.key === ' ' || e.key === 'Enter')) return; if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); step(1); } if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1); } });

  /* 명단 창 */
  const dlg = $('#dlg');
  function openRoster() {
    const s = st.set; dlg.hidden = false; dlg.innerHTML = `<form><h2>우리 반 명단</h2><p class="note" style="padding-bottom:1rem">나이스나 엑셀 명단을 그대로 복사해 붙이면 번호와 이름만 골라 읽어요.</p><div class="two"><div><label class="fld">이름 (한 줄에 한 명)<textarea id="rt" placeholder="1 김하늘&#10;2 이도윤&#10;3 박소율"></textarea></label><label class="b" for="rf">엑셀·CSV 파일로 넣기</label><input id="rf" type="file" accept=".xlsx,.xls,.csv,.txt" class="sr"><p class="note" id="rc" style="margin-top:8px"></p></div>
      <div><label class="fld">학교 이름<input id="r-school"></label><div class="two" style="grid-template-columns:1fr 1fr;gap:10px"><label class="fld">학년<select id="r-grade"><option value="">고르기</option>${[1, 2, 3, 4, 5, 6].map(i => `<option>${i}</option>`).join('')}</select></label><label class="fld">반<input id="r-cls"></label></div><label class="fld">선생님 이름<input id="r-teacher"></label><label class="fld">PPT 글꼴<select id="r-font"><option value="LeeSeoyun">이서윤체 (파일에 함께 담겨요)</option><option>맑은 고딕</option></select></label><p class="note" style="padding:0 0 .75rem">글씨가 다르게 보이는 컴퓨터에는 <button type="button" class="b t" id="ttf" style="display:inline;min-height:0;padding:0;font-size:inherit">글꼴 파일</button>을 받아 설치해 주세요.</p><label class="ck"><input type="checkbox" id="r-named"> 활동지에 이름 넣어 한 명씩 만들기</label><label class="ck" id="syl" hidden><input type="checkbox" id="r-sync"> <span>다른 컴퓨터에서도 쓰기<br><span class="note">켜면 명단이 내 Claude 계정의 비공개 공간에도 저장돼요. 끄면 이 브라우저에만 있어요.</span></span></label></div></div>
      <div class="row" style="margin-top:1rem"><button class="b k">저장하고 닫기</button><button type="button" class="b" id="rx">명단 지우기</button></div></form>`;
    const rt = $('#rt'), cnt = () => { const r = parse(rt.value); $('#rc').textContent = r.length ? `${r.length}명: ${r.slice(0, 5).map(p => p.no + ' ' + p.name).join(', ')}${r.length > 5 ? ' …' : ''}` : '비어 있으면 예시 명단 24명을 써요.'; };
    rt.value = st.roster; cnt(); rt.oninput = () => { st.roster = rt.value; cnt(); save(); };
    ['school', 'grade', 'cls', 'teacher', 'font'].forEach(k => { const e = $('#r-' + k); e.value = s[k]; e.oninput = () => { if (k === 'open' && !e.value) return; s[k] = e.value; if (k === 'grade') st.lv = +e.value || 0; save(); }; }); $('#r-named').checked = s.named; $('#r-named').onchange = e => { s.named = e.target.checked; save(); };
    if (cloud) { $('#syl').hidden = false; $('#r-sync').checked = st.sync; $('#r-sync').onchange = e => { st.sync = e.target.checked; if (!st.sync) cloud.delete().then(() => toast('계정에 저장된 명단을 지웠어요')).catch(() => toast('계정에 저장된 명단을 지우지 못했어요')); save(); }; }
    $('#ttf').onclick = async () => { try { give('이서윤체.ttf', new Blob([(await EN.fontData()).slice(176)], { type: 'font/ttf' })); } catch (e) { toast('글꼴을 받지 못했어요. 다시 눌러 주세요.'); } };
    $('#rx').onclick = () => { rt.value = st.roster = ''; cnt(); save(); rt.focus(); };
    $('#rf').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { let t; if (/\.(txt|csv)$/i.test(f.name)) { const b = await f.arrayBuffer(); try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (_) { t = new TextDecoder('euc-kr').decode(b); } t = /\.csv$/i.test(f.name) ? rows(t.split(/\r?\n/).map(l => l.split(',').map(q => q.replace(/^"|"$/g, '')))) : t; } else { toast('엑셀을 읽는 중', 20000); if (!window.XLSX) await new Promise((r, j) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = r; s.onerror = j; document.head.append(s); }); const wb = XLSX.read(await f.arrayBuffer()); t = wb.SheetNames.map(n => rows(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }))).find(q => parse(q).length) || ''; } const n = parse(t).length; if (!n) return toast('파일에서 이름을 찾지 못했어요. 이름 줄을 복사해서 붙여 주세요.', 5000); rt.value = st.roster = t; cnt(); save(); toast(n + '명을 읽었어요'); } catch (err) { toast('이 파일은 읽을 수 없어요. 이름 줄을 복사해서 붙여 주세요.', 5000); } };
    $('form', dlg).onsubmit = e => { e.preventDefault(); shut(); }; rt.focus();
  }
  /* 표에서 '이름/성명' 칸 찾기 */
  function rows(R) {
    let h = -1, ni = -1, bi = -1; R.some((r, i) => { const k = r.findIndex(q => /^(이름|성명|학생명|학생 ?이름)$/.test(String(q).replace(/\s/g, ''))); if (k >= 0) { h = i; ni = k; bi = r.findIndex(q => /^(번호|출석번호|순번?)$/.test(String(q).replace(/\s/g, ''))); return true; } });
    if (ni < 0) return R.map(r => r.map(q => String(q).trim()).filter(Boolean).join('\t')).filter(l => /[가-힣]{2,}/.test(l)).join('\n');
    return R.slice(h + 1).filter(r => String(r[ni] || '').trim()).map(r => `${bi >= 0 && /^\d+$/.test(String(r[bi]).trim()) ? String(r[bi]).trim() + ' ' : ''}${String(r[ni]).trim().replace(/\s+/g, '')}`).join('\n');
  }
  window.__rows = rows;
  function shut() { dlg.hidden = true; head(); route(); }
  dlg.onclick = e => { if (e.target === dlg) shut(); };

  /* 누르기와 이동 */
  $('#bRoster').onclick = openRoster;
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.pick || d.pickw) { const id = d.pick || d.pickw, i = st.pack.indexOf(id); i < 0 ? st.pack.push(id) : st.pack.splice(i, 1); save(); head(); const on = i < 0; if (location.hash === '#pack') return packView(); if (d.pickw) { $$(`[data-pick="${id}"]`).forEach(q => q.outerHTML = pickB(id)); b.textContent = on ? '담았어요' : '담기'; b.classList.toggle('on', on); } else $$(`[data-pick="${id}"]`).forEach(q => { const f = q === document.activeElement; q.insertAdjacentHTML('afterend', pickB(id)); const z = q.nextElementSibling; q.remove(); if (f) z.focus(); }); }
    else if (d.dl) run(b, d.ids.split(',').filter(A), d.dl);
    else if (d.set) { SETS[+d.set].ids.filter(q => fit(A(q))).forEach(id => st.pack.includes(id) || st.pack.push(id)); save(); head(); if (location.hash === '#pack') packView(); else location.hash = 'pack'; }
    else if ('lv' in d) { st.lv = +d.lv; save(); const h = location.hash; if ($('#find').value.trim()) search(); else if (h.startsWith('#a-')) actView(h.slice(3)); else monthView(mon); const f = $(`[data-lv="${d.lv}"]`); if (f) f.focus(); }
    else if (d.mv) { const [i, k] = d.mv.split(',').map(Number), j = i + k; if (j >= 0 && j < st.pack.length) { [st.pack[i], st.pack[j]] = [st.pack[j], st.pack[i]]; save(); packView(); } }
    else if (b.id === 'clr') { st.pack = []; save(); head(); packView(); }
  });
  function search() { const q = $('#find').value.trim(); if (!q) return route(); cur = null; tabs(0); const W = q.split(/\s+/), L = LIST.filter(r => { const a = madeOf(r), t = r.slice(3, 7).join(' ') + r[1] + '월' + (r[2] ? ' ' + r[2] + '일' : '') + (a ? a.n + a.d + (a.sub || []).join() + a.tip.join() : ''); return a && W.every(w => t.includes(w)); }); main.innerHTML = `<section class="sec"><div class="sh"><h2>"${esc(q)}" ${L.length}가지</h2></div>${L.map(line).join('') || '<p class="note">찾는 수업이 없어요. 더 짧은 낱말로 찾아보세요.</p>'}</section>`; }
  $('#find').oninput = search;
  const tabs = m => { $('#mons').innerHTML = ORDER.map(k => `<a href="#c-${k}"${k === m ? ' aria-current="page"' : ''}>${k}월</a>`).join(''); };
  function route(e) {
    const h = location.hash.slice(1); if (e) $('#find').value = ''; cur = null; const g = h.match(/^g-([1-6])$/); if (g) { st.lv = +g[1]; save(); }
    const a = h.startsWith('a-') && A(h.slice(2)), m = h.startsWith('c-') ? +h.slice(2) || 3 : mon || first(); tabs(a ? a.c : h === 'pack' ? 0 : m);
    if (a) actView(a.id); else if (h === 'pack') packView(); else monthView(m); if (e) scrollTo(0, 0);
  }
  addEventListener('hashchange', route); head(); route();

  /* 다른 컴퓨터와 맞추기 (켠 사람만) */
  if (window.claude && claude.use) (async () => {
    try { const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const doc = db.collection('data/users/' + id).doc('kit'); const s = await doc.get(); cloud = doc;
      if (s.exists) { const o = JSON.parse(s.data().json); if (o.at > (st.at || 0) || !st.roster) { take(o); old(); st.sync = true; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } head(); if (dlg.hidden && !dlg.contains(document.activeElement)) route(); } } } catch (e) { }
  })();
})();

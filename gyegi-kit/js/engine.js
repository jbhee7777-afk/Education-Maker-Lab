/* 한 번 그린 설계(ops)를 화면·PDF·PPT 세 곳에 똑같이 쓰는 엔진. 단위는 인치, 글자는 pt */
(function () {
  const FONT = 'LeeSeoyun';
  const SL = { w: 13.333, h: 7.5 }, A4 = { w: 8.27, h: 11.69 };
  const INK = '#3D352E', SUB = '#766A5D', LINE = '#CDBFAC';
  const lv = b => b ? 1 : 0;
  const mc = document.createElement('canvas').getContext('2d');
  const setF = (g, px, b) => { g.font = `${b ? 700 : 400} ${px}px "${FONT}","Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif`; };

  /* 낱말 단위 줄바꿈, 한 낱말이 너무 길면 글자 단위 */
  function wrap(s, w, pt, b) {
    setF(mc, 100, b); const lim = w * 72 / pt * 100, m = t => mc.measureText(t).width, out = [];
    String(s == null ? '' : s).split('\n').forEach(par => {
      let cur = '';
      par.split(' ').forEach(word => {
        const t = cur ? cur + ' ' + word : word;
        if (m(t) <= lim) { cur = t; return; }
        if (cur) out.push(cur);
        cur = word;
        while (m(cur) > lim && cur.length > 1) { let k = cur.length; while (k > 1 && m(cur.slice(0, k)) > lim) k--; out.push(cur.slice(0, k)); cur = cur.slice(k); }
      });
      out.push(cur);
    });
    return out;
  }
  const wid = (t, pt, b) => { setF(mc, 100, lv(b, pt)); return mc.measureText(String(t)).width / 100 * pt / 72; };
  const hOf = (n, pt, lh) => n * pt * lh / 72;
  function fit(s, w, h, pt, b, lh, min, one) {
    min = min || 9; let L;
    for (; ; pt -= pt > 30 ? 2 : 1) { L = wrap(s, w * .95, pt, b); if (hOf(L.length, pt, lh) <= h && (!one || L.length === 1) || pt <= min) return { pt, L }; }
  }
  /* 만들기 도우미 */
  const T = (x, y, w, h, s, o) => { o = o || {}; const lh = o.lh || 1.3, b = lv(o.b, o.s || 14), f = fit(s, w, h, o.s || 14, b, lh, o.min, o.one); return { k: 't', x, y, w, h, s: String(s == null ? '' : s), pt: f.pt, L: f.L, b, c: o.c || INK, al: o.al || 'l', va: o.va || 't', lh, rot: o.rot || 0, ol: o.ol, tm: o.tm }; };
  const R = (x, y, w, h, fill, o) => Object.assign({ k: 'r', x, y, w, h, fill }, o);
  const E = (x, y, w, h, fill, o) => Object.assign({ k: 'e', x, y, w, h, fill }, o);
  const LN = (x1, y1, x2, y2, c, o) => Object.assign({ k: 'l', x1, y1, x2, y2, c: c || LINE, lw: 1 }, o);
  const P = (x, y, w, h, img) => ({ k: 'i', x, y, w, h, img });

  const IM = {};
  function loadImg(n) { return IM[n] ? IM[n].p : (IM[n] = {}, IM[n].p = new Promise(r => { const i = new Image(); i.onload = () => { IM[n].i = i; r(); }; i.onerror = () => r(); i.src = `art/${n}.png`; })); }
  const ASP = {};
  /* 상자 안에 비율을 지켜 넣기 */
  function pic(n, x, y, w, h) { const a = ASP[n] || 1; let iw = w, ih = w / a; if (ih > h) { ih = h; iw = h * a; } return P(x + (w - iw) / 2, y + h - ih, iw, ih, n); }

  function rr(g, x, y, w, h, r) { g.beginPath(); if (r) g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); else g.rect(x, y, w, h); }
  function draw(cv, pg, wpx) {
    const z = wpx / pg.w, g = cv.getContext('2d'); cv.width = Math.round(pg.w * z); cv.height = Math.round(pg.h * z);
    g.fillStyle = pg.bg || '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    pg.ops.forEach(o => {
      g.save(); g.setLineDash(o.dash ? [z * .07, z * .06] : []);
      if (o.k === 'r' || o.k === 'e') {
        if (o.k === 'r') rr(g, o.x * z, o.y * z, o.w * z, o.h * z, (o.r || 0) * z); else { g.beginPath(); g.ellipse((o.x + o.w / 2) * z, (o.y + o.h / 2) * z, o.w / 2 * z, o.h / 2 * z, 0, 0, 7); }
        if (o.fill) { g.fillStyle = o.fill; g.fill(); } if (o.st) { g.strokeStyle = o.st; g.lineWidth = (o.lw || 1) / 72 * z; g.stroke(); }
      } else if (o.k === 'l') { g.strokeStyle = o.c; g.lineWidth = o.lw / 72 * z; g.beginPath(); g.moveTo(o.x1 * z, o.y1 * z); g.lineTo(o.x2 * z, o.y2 * z); g.stroke(); }
      else if (o.k === 'i') { const im = IM[o.img] && IM[o.img].i; if (im) g.drawImage(im, o.x * z, o.y * z, o.w * z, o.h * z); }
      else if (o.k === 't') {
        if (o.rot) { g.translate((o.x + o.w / 2) * z, (o.y + o.h / 2) * z); g.rotate(o.rot * Math.PI / 180); g.translate(-(o.x + o.w / 2) * z, -(o.y + o.h / 2) * z); }
        setF(g, o.pt / 72 * z, o.b); g.fillStyle = o.c; g.textBaseline = 'middle'; g.textAlign = { l: 'left', c: 'center', r: 'right' }[o.al];
        const lh = o.pt * o.lh / 72, tot = lh * o.L.length, y0 = o.y + (o.va === 'm' ? (o.h - tot) / 2 : o.va === 'b' ? o.h - tot : 0), x = o.x + (o.al === 'c' ? o.w / 2 : o.al === 'r' ? o.w : 0);
        o.L.forEach((s, i) => { const Y = (y0 + lh * (i + .5)) * z; if (o.ol) { g.lineJoin = 'round'; g.strokeStyle = o.ol; g.lineWidth = o.pt * .034 / 72 * z; g.strokeText(s, x * z, Y); } g.fillText(s, x * z, Y); });
      }
      g.restore();
    });
  }
  const textOf = pg => pg.ops.filter(o => o.k === 't').map(o => o.s).join(' ');
  async function ready(pages) {
    await document.fonts.load(`400 20px "${FONT}"`, '가A1').catch(() => { });
    await Promise.all([...new Set(pages.flatMap(p => p.ops.filter(o => o.k === 'i').map(o => o.img)))].map(loadImg));
  }

  /* 마무리: 같은 그림은 한 번만 담고, 글꼴을 파일 안에 넣어요. 글꼴이 없는 컴퓨터에서도 같은 글씨로 열려요 */
  let FD; const fontData = () => FD || (FD = new Promise((r, j) => { if (window.FONT64) return r(); const s = document.createElement('script'); s.src = 'js/font.js'; s.onload = r; s.onerror = j; document.head.append(s); }).then(() => Uint8Array.from(atob(window.FONT64), c => c.charCodeAt(0))).catch(() => FD = null));
  async function pack(blob, embed) {
    const z = await JSZip.loadAsync(blob), seen = {}, map = {};
    for (const f of Object.keys(z.files).filter(f => /^ppt\/media\//.test(f) && !z.files[f].dir)) { const b = await z.file(f).async('uint8array'); let h = b.length; for (let i = 0; i < b.length; i += 7) h = (h * 31 + b[i]) | 0; const k = b.length + '.' + h; if (seen[k]) { map[f.split('/').pop()] = seen[k].split('/').pop(); z.remove(f); } else seen[k] = f; }
    for (const f of Object.keys(z.files).filter(f => /^ppt\/slides\/_rels\/.*\.rels$/.test(f))) { const t = await z.file(f).async('string'); z.file(f, t.replace(/media\/([^"]+)/g, (m, n) => 'media/' + (map[n] || n))); }
    const d = embed && await fontData();
    if (d) {
      z.file('ppt/fonts/font1.fntdata', d);
      const ed = async (f, fn) => z.file(f, fn(await z.file(f).async('string')));
      await ed('[Content_Types].xml', t => t.replace(/(<Types[^>]*>)/, '$1<Default Extension="fntdata" ContentType="application/x-fontdata"/>'));
      await ed('ppt/_rels/presentation.xml.rels', t => t.replace('</Relationships>', '<Relationship Id="rIdFont1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font1.fntdata"/></Relationships>'));
      await ed('ppt/presentation.xml', t => t.replace(/(<p:notesSz[^>]*\/>)/, `$1<p:embeddedFontLst><p:embeddedFont><p:font typeface="${FONT}"/><p:regular r:id="rIdFont1"/></p:embeddedFont></p:embeddedFontLst>`));
    }
    return z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
  }

  /* PPT로 */
  const hx = c => c.replace('#', '');
  const DATA = {};
  async function imgData(n) { if (DATA[n]) return DATA[n]; await loadImg(n); const i = IM[n].i; if (!i) return null; const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return DATA[n] = c.toDataURL('image/png'); }
  async function pptx(pages, size, title, face) {
    face = face || FONT;
    const X = new PptxGenJS(); X.defineLayout({ name: 'P', width: size.w, height: size.h }); X.layout = 'P'; X.title = title; X.lang = 'ko-KR';
    const ln = o => ({ color: hx(o.st || o.c), width: o.lw || 1, dashType: o.dash ? 'dash' : 'solid' });
    for (const pg of pages) {
      const s = X.addSlide(); s.background = { color: hx(pg.bg || '#FFFFFF') };
      for (const o of pg.ops) {
        if (o.k === 'r') s.addShape(o.r ? 'roundRect' : 'rect', Object.assign({ x: o.x, y: o.y, w: o.w, h: o.h, fill: o.fill ? { color: hx(o.fill) } : { type: 'none' } }, o.st ? { line: ln(o) } : {}, o.r ? { rectRadius: Math.min(o.r, o.w / 2, o.h / 2) } : {}));
        else if (o.k === 'e') s.addShape('ellipse', Object.assign({ x: o.x, y: o.y, w: o.w, h: o.h, fill: o.fill ? { color: hx(o.fill) } : { type: 'none' } }, o.st ? { line: ln(o) } : {}));
        else if (o.k === 'l') { const x = Math.min(o.x1, o.x2), y = Math.min(o.y1, o.y2); s.addShape('line', { x, y, w: Math.abs(o.x2 - o.x1), h: Math.abs(o.y2 - o.y1), flipV: (o.x2 - o.x1) * (o.y2 - o.y1) < 0, line: ln(o) }); }
        else if (o.k === 'i') { const d = await imgData(o.img); if (d) s.addImage(Object.assign({ data: d, x: o.x, y: o.y, w: o.w, h: o.h }, o.href ? { hyperlink: { url: o.href, tooltip: '유튜브에서 영상 보기' } } : {})); }
        else if (o.s) s.addText(o.href ? [{ text: o.L.join('\n'), options: { hyperlink: { url: o.href, tooltip: '유튜브에서 영상 보기' } } }] : o.L.join('\n'), Object.assign({ x: o.x - .06, y: o.y, w: o.w + .12, h: o.h, margin: 0, fontFace: face, fontSize: o.pt * (face === FONT ? .98 : .9), bold: !!o.b, color: hx(o.c), align: { l: 'left', c: 'center', r: 'right' }[o.al], valign: { t: 'top', m: 'middle', b: 'bottom' }[o.va], lineSpacing: o.pt * o.lh, rotate: (o.rot + 360) % 360, wrap: true }, o.ol ? { outline: { color: hx(o.ol), size: Math.max(1, o.pt * .017) } } : {}));
      }
      if (pg.note) s.addNotes(pg.note);
    }
    return pack(await X.write({ outputType: 'blob', compression: false }), face === FONT);
  }

  /* PDF로 (쪽마다 그림 한 장) */
  async function pdf(pages, onp) {
    const enc = new TextEncoder(), parts = [], off = []; let pos = 0;
    const put = d => { const b = typeof d === 'string' ? enc.encode(d) : d; parts.push(b); pos += b.length; }, obj = (i, s) => { off[i] = pos; put(`${i} 0 obj\n${s}\nendobj\n`); };
    put('%PDF-1.4\n%\u00e2\u00e3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
    const cv = document.createElement('canvas');
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i], n = 3 + i * 3, W = (p.w * 72).toFixed(2), H = (p.h * 72).toFixed(2); draw(cv, p, p.w * (pages.length > 60 ? 140 : 190));
      const bl = await new Promise(r => cv.toBlob(r, 'image/jpeg', .88)), bytes = new Uint8Array(await bl.arrayBuffer()), c = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`;
      obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I ${n + 2} 0 R>>>>/Contents ${n + 1} 0 R>>`);
      obj(n + 1, `<</Length ${c.length}>>\nstream\n${c}\nendstream`);
      off[n + 2] = pos; put(`${n + 2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bytes.length}>>\nstream\n`); put(bytes); put('\nendstream\nendobj\n');
      onp && onp(i + 1, pages.length);
    }
    const x = pos, N = off.length; put(`xref\n0 ${N}\n0000000000 65535 f \n` + off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  window.EN = { SL, A4, INK, SUB, LINE, T, R, E, LN, pic, wrap, hOf, fit, draw, ready, pptx, pdf, textOf, wid, fontData };
})();

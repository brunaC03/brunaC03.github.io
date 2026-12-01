/* =========================================================
   ENTRE A VITÓRIA E A GLÓRIA — motor de pixel art
   Todos os cenários, retratos, ícones e partículas são
   desenhados em código (arte original, sem imagens externas).
   Resolução interna dos cenários: 320 x 120 pixels.
   ========================================================= */
window.EVG_PIXEL = (function () {
  "use strict";
  const W = 320, H = 120;

  const P = {
    ink: "#1a1420", white: "#f3ead8",
    marble: "#efe6d2", marble2: "#cfc2a6", marble3: "#9f9277",
    stone: "#9b8f7a", stone2: "#756a58", stone3: "#5b5142",
    sand: "#e6c98f", sand2: "#cfae73", sand3: "#b08a55",
    terra: "#c0593f", terra2: "#8c3a2b", terra3: "#e08a64",
    gold: "#e2b54a", gold2: "#a87a2a", gold3: "#f4dc8a",
    olive: "#6f8240", olive2: "#4d5e2a", olive3: "#9aad5c", olive4: "#b8c48a",
    grass: "#7d8f4a", grass2: "#5f7038", grass3: "#4a5a2c",
    pine: "#2f4a35", pine2: "#22382a",
    wood: "#6b4425", wood2: "#45291a",
    bronze: "#b07a3c", bronze2: "#7a4e27", bronze3: "#d9a35e",
    blue: "#2f4f7f", blue2: "#46699c", blue3: "#7fa3cf",
    purple: "#5b2a6e", purple2: "#7d3f91",
    skin: "#c98b5e", skin2: "#a76a43", skin3: "#e0a97a",
    hair: "#2a1c12", hair2: "#4a3020"
  };

  /* ---------- primitivas ---------- */
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function px(c, x, y, col) { R(c, x, y, 1, 1, col); }
  function rng(seed) {
    let s = (Math.imul(seed + 1, 2654435761) >>> 0) || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  function circle(c, cx, cy, r, col) {
    for (let dy = -r; dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy)); R(c, cx - w, cy + dy, 2 * w + 1, 1, col); }
  }
  function ellipse(c, cx, cy, rx, ry, col) {
    if (ry <= 0) { R(c, cx - rx, cy, rx * 2 + 1, 1, col); return; }
    for (let dy = -ry; dy <= ry; dy++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry)))); R(c, cx - w, cy + dy, 2 * w + 1, 1, col); }
  }
  function line(c, x0, y0, x1, y1, col) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy, guard = 0;
    c.fillStyle = col;
    while (guard++ < 800) {
      c.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  function sky(c, cols, h) {
    const n = cols.length, bh = h / n;
    for (let i = 0; i < n; i++) R(c, 0, Math.floor(i * bh), W, Math.ceil(bh) + 1, cols[i]);
    for (let i = 1; i < n; i++) {
      const y = Math.floor(i * bh);
      c.fillStyle = cols[i - 1]; for (let x = 0; x < W; x += 2) c.fillRect(x, y, 1, 1);
      c.fillStyle = cols[i]; for (let x = 1; x < W; x += 2) c.fillRect(x, y - 1, 1, 1);
    }
  }
  function ridge(c, seed, base, amp, col, top, freq) {
    const r = rng(seed), ph1 = r() * 6, ph2 = r() * 6, f1 = freq || 0.02, f2 = f1 * 2.7, ys = [];
    for (let x = 0; x < W; x++) {
      const y = Math.round(base - amp * (0.6 + 0.4 * Math.sin(x * f1 + ph1)) - amp * 0.35 * Math.sin(x * f2 + ph2));
      ys.push(y); R(c, x, y, 1, H - y, col); if (top) px(c, x, y, top);
    }
    return ys;
  }
  function specks(c, seed, x0, y0, w, h, cols, n) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) px(c, x0 + r() * w, y0 + r() * h, cols[(r() * cols.length) | 0]);
  }

  /* ---------- arquitetura ---------- */
  function temple(c, o) {
    const x = o.x, base = o.base, w = o.w, n = o.n, colH = o.colH, cw = o.cw || 4;
    const m = o.m || P.marble, m2 = o.m2 || P.marble2, m3 = o.m3 || P.marble3;
    // crepidoma (degraus)
    R(c, x - 6, base - 2, w + 12, 2, m3); R(c, x - 4, base - 4, w + 8, 2, m2); R(c, x - 2, base - 6, w + 4, 2, m);
    const top = base - 6 - colH;
    R(c, x + 1, top, w - 2, colH, o.shadow || "#3a3042");
    if (o.door) R(c, x + w / 2 - 4, top + colH * 0.35, 8, colH * 0.65, o.door);
    const gap = (w - cw * n) / (n - 1);
    for (let i = 0; i < n; i++) {
      const cx = Math.round(x + i * (cw + gap));
      R(c, cx, top, cw, colH, m); R(c, cx + cw - 1, top, 1, colH, m3);
      if (cw >= 4) R(c, cx + 1, top + 2, 1, colH - 2, m2);
      if (cw >= 6) R(c, cx + 3, top + 2, 1, colH - 2, m2);
      R(c, cx - 1, top, cw + 2, 1, m); R(c, cx - 1, top + 1, cw + 2, 1, m2);
    }
    // arquitrave, friso pintado (tríglifos), cornija
    R(c, x - 2, top - 3, w + 4, 3, m); R(c, x - 2, top - 1, w + 4, 1, m2);
    R(c, x - 2, top - 6, w + 4, 3, o.frieze || P.terra2);
    for (let fx = x - 2; fx < x + w + 2; fx += 6) R(c, fx, top - 6, 2, 3, o.trig || "#2f3f6e");
    R(c, x - 4, top - 8, w + 8, 2, m);
    if (o.flat) { R(c, x - 4, top - 10, w + 8, 2, o.roof || P.terra); return top; }
    // frontão
    const ph = Math.max(4, Math.round((w + 8) * 0.15)), cx = x + w / 2;
    for (let r = 0; r < ph; r++) { const half = Math.round(((w + 8) / 2) * (r + 1) / ph); R(c, cx - half, top - 8 - ph + r, half * 2, 1, m); }
    for (let r = 2; r < ph; r++) { const half = Math.round(((w + 8) / 2) * (r + 1) / ph) - 4; if (half > 0) R(c, cx - half, top - 8 - ph + r, half * 2, 1, o.tymp || "#2f3f6e"); }
    if (ph > 6) { // figuras esculpidas no tímpano
      for (let k = -3; k <= 3; k++) { const fh = 3 - Math.abs(k) * 0.6; if (fh >= 1) R(c, cx + k * Math.round(w / 9) - 1, top - 9 - fh, 2, fh, m2); }
    }
    if (o.acro) { R(c, cx - 1, top - 8 - ph - 3, 3, 3, P.gold); R(c, x - 5, top - 11, 2, 3, P.gold); R(c, x + w + 3, top - 11, 2, 3, P.gold); }
    return top;
  }
  function statue(c, x, base, big) {
    const s = big ? 2 : 1;
    R(c, x - 3 * s, base - 5 * s, 8 * s, 5 * s, P.marble2); R(c, x - 3 * s, base - 5 * s, 8 * s, 1, P.marble);
    R(c, x - 3 * s, base - 1, 8 * s, 1, P.marble3);
    if (big) { for (let i = 0; i < 3; i++) R(c, x - 3, base - 8 + i * 2, 10 + (i % 2) * 2, 1, P.stone2); }
    const b = base - 5 * s;
    R(c, x, b - 10 * s, 2 * s, 2 * s, P.bronze3);
    R(c, x - 1 * s, b - 8 * s, 4 * s, 5 * s, P.bronze); R(c, x + 2 * s, b - 8 * s, 1 * s, 5 * s, P.bronze2);
    R(c, x + 3 * s, b - 10 * s, 1 * s, 3 * s, P.bronze); // braço erguido
    R(c, x - 2 * s, b - 8 * s, 1 * s, 3 * s, P.bronze2);
    R(c, x - 1 * s, b - 3 * s, 1 * s, 3 * s, P.bronze2); R(c, x + 2 * s, b - 3 * s, 1 * s, 3 * s, P.bronze2);
  }
  function pine(c, x, y, h) {
    for (let i = 0; i < h; i++) { const w = Math.max(1, Math.round((i / h) * 4)); R(c, x - w, y + i, w * 2 + 1, 1, i % 3 === 0 ? P.pine2 : P.pine); }
    R(c, x, y + h, 1, 2, P.wood2);
  }
  function olive(c, x, base, s, t, seed) {
    const r = rng(seed), sway = Math.round(Math.sin(t * 1.1 + seed) * 0.8);
    R(c, x, base - 10 * s, 2 * s, 10 * s, P.wood); R(c, x + 2 * s - 1, base - 10 * s, 1, 10 * s, P.wood2);
    R(c, x - s, base - 7 * s, s, 2 * s, P.wood); R(c, x + 2 * s, base - 9 * s, s, 2 * s, P.wood);
    for (let i = 0; i < 9; i++) {
      const cx = x + (r() * 18 - 8) * s + sway, cy = base - 12 * s - r() * 7 * s;
      ellipse(c, Math.round(cx), Math.round(cy), Math.round((3 + r() * 3) * s), Math.max(1, Math.round((2 + r() * 1.5) * s)), i % 3 === 0 ? P.olive2 : P.olive);
    }
    for (let i = 0; i < 18; i++) px(c, x + (r() * 20 - 9) * s + sway, base - 12 * s - r() * 9 * s, i % 2 ? P.olive3 : P.olive4);
  }
  function cloud(c, x, y, w, col, col2) {
    ellipse(c, x, y, w, 3, col); ellipse(c, x - w * 0.4, y + 1, w * 0.5, 2, col); ellipse(c, x + w * 0.3, y - 2, w * 0.5, 3, col);
    R(c, x - w, y + 3, w * 2, 1, col2);
  }
  function birds(c, t, n, y0) {
    for (let i = 0; i < n; i++) {
      const bx = ((t * (10 + i * 2) + i * 97) % (W + 40)) - 20, by = y0 + i * 5 + Math.sin(t * 2 + i) * 2;
      const up = Math.floor(t * 5 + i) % 2;
      px(c, bx, by, P.ink); px(c, bx - 1, by - up, P.ink); px(c, bx + 1, by - up, P.ink);
      px(c, bx - 2, by - up * 2 + (up ? 0 : 0), P.ink); px(c, bx + 2, by - up * 2, P.ink);
    }
  }
  function smoke(c, x, y, t, n, h, light, dark) {
    for (let i = 0; i < n; i++) {
      const p = (t * 0.12 + i / n) % 1;
      const sx = x + Math.sin(p * 7 + i) * 2 + p * 10, sy = y - p * h;
      const s = 1 + Math.floor(p * 4);
      if (p > 0.8 && i % 2) continue;
      R(c, sx, sy, s, s, p < 0.5 ? light : dark);
    }
  }
  function flame(c, x, y, t, s) {
    const f = Math.floor(t * 10) % 3;
    R(c, x - 1 * s, y - 3 * s, 3 * s, 3 * s, P.terra);
    R(c, x, y - (4 + f) * s, 1 * s, (2 + f) * s, P.gold);
    R(c, x - 1 * s + (f === 1 ? 1 : 0), y - 2 * s, 2 * s, 2 * s, P.gold3);
  }
  function glow(c, x, y, r, col, t) {
    c.fillStyle = col;
    const rr = r + Math.round(Math.sin(t * 9) * 0.6);
    for (let dy = -rr; dy <= rr; dy++) for (let dx = -rr; dx <= rr; dx++) {
      if ((dx + dy) % 2 === 0 && dx * dx + dy * dy <= rr * rr) c.fillRect(x + dx, y + dy, 1, 1);
    }
  }

  /* ---------- figuras ---------- */
  function person(c, x, base, o) {
    const skin = o.skin || P.skin, h = o.h || 10, f = o.frame || 0, up = o.up || 0;
    R(c, x + 1, base - h - up, 2, 2, skin); px(c, x + 1, base - h - up, o.hair || P.hair);
    R(c, x, base - h + 2 - up, 4, h - 4, o.robe); px(c, x + 3, base - h + 2 - up, o.robe2 || o.robe);
    if (o.arms) { R(c, x - 1, base - h - 1 - up, 1, 3, skin); R(c, x + 4, base - h - 1 - up, 1, 3, skin); }
    R(c, x + (f ? 0 : 1), base - 2, 1, 2, skin); R(c, x + (f ? 3 : 2), base - 2, 1, 2, skin);
  }
  function runner(c, x, base, f, skin, hair) {
    const s2 = P.skin2;
    R(c, x + 2, base - 10, 2, 2, skin); px(c, x + 2, base - 10, hair);
    R(c, x + 2, base - 8, 2, 4, skin);
    if (f % 2) { R(c, x + 4, base - 8, 1, 2, s2); R(c, x + 1, base - 7, 1, 2, s2); }
    else { R(c, x + 1, base - 8, 1, 2, s2); R(c, x + 4, base - 7, 1, 2, s2); }
    const a = f % 4;
    if (a === 0) { R(c, x + 1, base - 4, 1, 2, s2); px(c, x, base - 2, s2); px(c, x, base - 1, s2); R(c, x + 3, base - 4, 1, 2, skin); R(c, x + 4, base - 2, 1, 2, skin); }
    else if (a === 2) { R(c, x + 1, base - 4, 1, 2, skin); px(c, x, base - 2, skin); px(c, x, base - 1, skin); R(c, x + 3, base - 4, 1, 2, s2); R(c, x + 4, base - 2, 1, 2, s2); }
    else { R(c, x + 2, base - 4, 1, 4, s2); R(c, x + 3, base - 4, 1, 3, skin); }
  }
  function horse(c, x, base, col, dark, f, standing) {
    R(c, x + 2, base - 7, 8, 4, col); R(c, x + 2, base - 4, 8, 1, dark);
    R(c, x + 9, base - 9, 2, 4, col); R(c, x + 10, base - 10, 3, 2, col); px(c, x + 12, base - 9, dark);
    R(c, x + 8, base - 10, 2, 1, dark); px(c, x + 9, base - 11, dark);
    R(c, x, base - 7, 2, 1, dark); R(c, x, base - 6, 1, 3, dark);
    if (standing) {
      R(c, x + 2, base - 3, 1, 3, dark); R(c, x + 4, base - 3, 1, 3, col); R(c, x + 8, base - 3, 1, 3, dark); R(c, x + 9, base - 3, 1, 3, col);
      return;
    }
    const a = f % 4;
    if (a < 2) { R(c, x + 1, base - 3, 1, 2, dark); px(c, x, base - 1, dark); R(c, x + 3, base - 3, 1, 3, col); R(c, x + 10, base - 4, 2, 1, dark); px(c, x + 12, base - 3, dark); R(c, x + 9, base - 3, 1, 3, col); }
    else { R(c, x + 2, base - 3, 1, 3, dark); R(c, x + 4, base - 3, 1, 2, col); px(c, x + 5, base - 1, col); R(c, x + 8, base - 3, 1, 3, dark); R(c, x + 7, base - 2, 1, 2, col); }
  }
  function quadriga(c, x, base, t, colors, seed) {
    const f = Math.floor(t * 12 + seed);
    for (let i = 3; i >= 0; i--) { const hc = colors[i]; horse(c, x + 16 + i * 2, base - i, hc[0], hc[1], f + i, false); }
    // carro
    const wx = x + 6, wy = base - 4;
    R(c, x + 2, base - 11, 9, 5, P.wood); R(c, x + 2, base - 11, 9, 1, P.bronze3); R(c, x + 10, base - 12, 2, 6, P.bronze);
    for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; px(c, wx + Math.round(Math.cos(a) * 4), wy + Math.round(Math.sin(a) * 4), P.wood2); }
    const ang = t * 10 + seed;
    for (let k = 0; k < 2; k++) { const a = ang + k * Math.PI / 2; line(c, wx - Math.cos(a) * 3, wy - Math.sin(a) * 3, wx + Math.cos(a) * 3, wy + Math.sin(a) * 3, P.wood); }
    px(c, wx, wy, P.bronze3);
    // condutor com chíton longo
    R(c, x + 6, base - 20, 2, 2, P.skin); px(c, x + 6, base - 20, P.hair);
    R(c, x + 5, base - 18, 4, 8, P.white); R(c, x + 8, base - 18, 1, 8, P.marble2);
    line(c, x + 9, base - 16, x + 24, base - 9, P.wood2);
  }
  function crowd(c, x0, x1, yTop, yBot, t, seed, cheer) {
    const r = rng(seed);
    const robes = ["#efe6d2", "#d9734e", "#6f9bd1", "#e2b54a", "#93a556", "#b9ab8c", "#a84635", "#cfc2a6", "#7d3f91"];
    for (let y = yTop; y < yBot; y += 4) {
      for (let x = x0 + ((y / 4) % 2) * 2; x < x1; x += 4) {
        const skip = r(); const robe = robes[(r() * robes.length) | 0]; const sk = r() < 0.5 ? P.skin : P.skin2; const ph = r() * 6;
        if (skip < 0.15) continue;
        const bob = cheer && Math.sin(t * 7 + ph) > 0.4 ? 1 : 0;
        R(c, x, y + 2 - bob, 3, 2, robe); R(c, x + 1, y - bob, 2, 2, sk); px(c, x + 1, y - bob, ph > 3 ? P.hair : P.hair2);
        if (cheer && Math.sin(t * 4 + ph * 2) > 0.85) R(c, x + 3, y - 2 - bob, 1, 2, sk);
      }
    }
  }
  function crowdBacks(c, x0, x1, y, t, seed, col) {
    const r = rng(seed);
    for (let x = x0; x < x1; x += 5) {
      const ph = r() * 6, hh = 2 + Math.round(r() * 2), bob = Math.sin(t * 6 + ph) > 0.5 ? 1 : 0;
      R(c, x, y - hh - bob, 4, 3, col); R(c, x - 1, y - bob, 6, H - y, col);
      if (Math.sin(t * 3 + ph) > 0.8) R(c, x + 4, y - hh - 4 - bob, 1, 3, col);
    }
  }
  function ox(c, x, base, f) {
    R(c, x, base - 7, 10, 4, "#8a6a4a"); R(c, x, base - 7, 10, 1, "#a48262");
    R(c, x + 10, base - 8, 3, 3, "#8a6a4a"); px(c, x + 11, base - 9, P.white); px(c, x + 13, base - 9, P.white);
    R(c, x + 1, base - 3, 1, 3, "#5e4630"); R(c, x + 8, base - 3, 1, 3, "#5e4630");
    R(c, x + 3 - (f ? 1 : 0), base - 3, 1, 3, "#6e5238"); R(c, x + 6 + (f ? 1 : 0), base - 3, 1, 3, "#6e5238");
    R(c, x + 3, base - 8, 4, 1, P.terra); // fita de sacrifício
  }

  /* ---------- personagem escolhido no cenário ---------- */
  function hero(c, id, x, base, t) {
    if (!id) return;
    const u = base - (Math.floor(t * 1.6) % 2);
    c.fillStyle = "rgba(10,8,20,0.35)"; c.fillRect(x, base, 10, 1);
    const sk = P.skin, sk2 = P.skin2;
    if (id === "alcibiades") {
      R(c, x + 3, base - 5, 1, 5, sk2); R(c, x + 6, base - 5, 1, 5, sk2); R(c, x + 2, base - 1, 2, 1, P.wood2); R(c, x + 6, base - 1, 2, 1, P.wood2);
      R(c, x + 2, u - 13, 6, 9, P.white);
      R(c, x + 1, u - 13, 3, 10, P.purple); R(c, x + 4, u - 9, 4, 5, P.purple); R(c, x + 1, u - 13, 1, 10, P.purple2); px(c, x + 5, u - 7, P.gold);
      R(c, x + 8, u - 12, 1, 5, sk);
      R(c, x + 3, u - 17, 4, 4, sk); R(c, x + 3, u - 18, 4, 2, P.hair); px(c, x + 2, u - 17, P.hair); px(c, x + 7, u - 18, P.hair);
      R(c, x + 3, u - 14, 3, 1, P.hair2); px(c, x + 6, u - 16, P.ink);
    } else if (id === "milon") {
      R(c, x + 2, base - 5, 2, 5, sk2); R(c, x + 6, base - 5, 2, 5, sk2);
      R(c, x + 1, u - 13, 8, 6, sk); R(c, x + 7, u - 13, 2, 6, sk2); px(c, x + 3, u - 11, sk2); px(c, x + 6, u - 11, sk2);
      R(c, x + 2, u - 7, 6, 3, P.terra); R(c, x + 2, u - 7, 6, 1, P.terra3);
      R(c, x, u - 12, 1, 5, sk); R(c, x + 9, u - 12, 1, 5, sk2);
      R(c, x + 3, u - 18, 4, 5, sk); R(c, x + 3, u - 15, 4, 2, P.hair); px(c, x + 6, u - 17, P.ink);
      R(c, x + 2, u - 19, 6, 1, P.olive); px(c, x + 3, u - 19, P.olive3); px(c, x + 6, u - 19, P.olive3); px(c, x + 2, u - 18, P.olive);
    } else if (id === "cinisca") {
      horse(c, x + 11, base, "#7a4e2a", "#4a2d18", 0, true);
      R(c, x + 2, u - 13, 6, 13 - (u - base) - 0, P.blue); R(c, x + 2, base - 1, 6, 1, P.blue);
      R(c, x + 2, u - 13, 6, 1, P.gold); R(c, x + 2, u - 10, 6, 1, P.blue2); px(c, x + 2, u - 13, P.gold3); px(c, x + 7, u - 13, P.gold3);
      R(c, x + 1, u - 12, 1, 4, sk); R(c, x + 8, u - 12, 1, 4, sk);
      R(c, x + 3, u - 17, 4, 4, sk); R(c, x + 3, u - 18, 4, 2, P.hair); R(c, x + 2, u - 17, 1, 6, P.hair); px(c, x + 6, u - 16, P.ink);
      R(c, x + 3, u - 18, 4, 1, P.terra);
    }
  }

  /* ---------- retratos (40 x 40) ---------- */
  function portrait(c, id, t) {
    const theme = { alcibiades: ["#2b2f5e", "#3c4380"], milon: ["#5a2a22", "#7f3b2c"], cinisca: ["#2f3f2a", "#46593a"] }[id] || ["#222", "#333"];
    R(c, 0, 0, 40, 40, theme[0]);
    for (let y = 0; y < 40; y += 2) for (let x = (y / 2) % 2; x < 40; x += 2) if (y > 26) px(c, x, y, theme[1]);
    circle(c, 20, 17, 15, theme[1]);
    for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; px(c, 20 + Math.round(Math.cos(a) * 15), 17 + Math.round(Math.sin(a) * 15), k % 2 ? P.gold2 : P.gold); }
    const br = Math.floor(t * 0.7) % 2, blink = (t % 3.4) < 0.14;
    const o = br; // respiração: desloca o busto 1px
    const sk = P.skin, sk2 = P.skin2, sk3 = P.skin3;
    const wide = id === "milon" ? 2 : 0;

    // busto e roupa
    for (let y = 30; y < 40; y++) { const w = 22 + (y - 30) * 1.4 + wide * 2; R(c, 20 - w / 2, y + o, w, 1, id === "milon" ? sk : (id === "alcibiades" ? P.purple : P.blue)); }
    if (id === "alcibiades") {
      for (let y = 30; y < 40; y++) R(c, 21 + (y - 30) * 0.4, y + o, 8 - (y - 30) * 0.3, 1, P.white);
      for (let y = 31; y < 40; y++) px(c, 12 + (y - 31) * 0.5, y + o, P.purple2);
      px(c, 14, 31 + o, P.gold); px(c, 15, 31 + o, P.gold3);
    } else if (id === "milon") {
      for (let y = 30; y < 40; y++) { const w = 22 + (y - 30) * 1.4 + 4; R(c, 20 + w / 2 - 3, y + o, 3, 1, sk2); }
      R(c, 13, 33 + o, 6, 1, sk2); R(c, 21, 33 + o, 6, 1, sk2); px(c, 20, 34 + o, sk2); px(c, 20, 36 + o, sk2);
    } else {
      R(c, 13, 30 + o, 14, 1, P.gold); px(c, 11, 31 + o, P.gold3); px(c, 28, 31 + o, P.gold3);
      for (let y = 32; y < 40; y += 3) R(c, 12, y + o, 16, 1, P.blue2);
      // cavalo de bronze, emblema
      const hx = 29, hy = 24 + o;
      R(c, hx + 2, hy, 3, 2, P.bronze); R(c, hx + 3, hy + 2, 4, 2, P.bronze); R(c, hx + 4, hy + 4, 4, 4, P.bronze); R(c, hx + 1, hy + 1, 2, 2, P.bronze);
      px(c, hx + 3, hy, P.bronze3); R(c, hx + 6, hy + 1, 1, 3, P.bronze2); px(c, hx + 2, hy + 1, P.ink);
    }
    // pescoço
    R(c, 17 - wide / 2, 25 + o, 6 + wide, 6, sk2);
    // cabelo atrás (Cinisca)
    if (id === "cinisca") { R(c, 12, 10 + o, 3, 18, P.hair); R(c, 25, 10 + o, 3, 18, P.hair); }
    // rosto
    const widths = [8, 10, 12, 12, 12, 12, 12, 12, 12, 11, 10, 9, 8, 6];
    widths.forEach((w0, i) => {
      const w = id === "cinisca" ? Math.max(4, w0 - 1) : w0 + (id === "milon" && i > 6 ? 1 : 0);
      const y = 9 + i + o, x0 = 20 - w / 2;
      R(c, x0, y, w, 1, sk); R(c, x0 + w - 2, y, 2, 1, sk2);
      if (i > 1 && i < 9) px(c, x0, y, sk3);
    });
    R(c, 13, 15 + o, 1, 3, sk2); R(c, 26, 15 + o, 1, 3, sk2);
    // olhos e sobrancelhas
    const hairC = id === "alcibiades" ? "#3b2417" : (id === "milon" ? P.hair : "#24160f");
    R(c, 15, 13 + o, 3, 1, hairC); R(c, 22, 13 + o, 3, 1, hairC);
    if (blink) { R(c, 16, 15 + o, 2, 1, P.ink); R(c, 22, 15 + o, 2, 1, P.ink); }
    else { R(c, 16, 14 + o, 2, 2, P.white); px(c, 17, 14 + o, P.ink); px(c, 17, 15 + o, P.ink); R(c, 22, 14 + o, 2, 2, P.white); px(c, 23, 14 + o, P.ink); px(c, 23, 15 + o, P.ink); }
    // nariz
    R(c, 20, 15 + o, 1, 3, sk2); R(c, 19, 18 + o, 2, 1, sk2);
    // cabelo, barba, adereços
    if (id === "alcibiades") {
      R(c, 13, 6 + o, 14, 5, hairC); R(c, 14, 5 + o, 12, 1, hairC); R(c, 12, 8 + o, 2, 8, hairC); R(c, 26, 8 + o, 2, 8, hairC);
      for (let x = 12; x < 28; x += 2) px(c, x, 5 + o + ((x / 2) % 2), "#5a3a22");
      for (let x = 13; x < 27; x += 3) px(c, x, 9 + o, "#5a3a22");
      R(c, 14, 20 + o, 2, 1, hairC); R(c, 24, 20 + o, 2, 1, hairC); R(c, 15, 21 + o, 10, 1, hairC); R(c, 16, 22 + o, 8, 1, hairC);
      R(c, 17, 19 + o, 6, 1, hairC); R(c, 18, 20 + o, 4, 1, "#8a4a3a");
      R(c, 13, 10 + o, 14, 1, P.gold); px(c, 20, 10 + o, P.gold3);
    } else if (id === "milon") {
      R(c, 14, 6 + o, 12, 3, hairC); R(c, 13, 8 + o, 2, 5, hairC); R(c, 25, 8 + o, 2, 5, hairC);
      for (let x = 12; x < 29; x++) { px(c, x, 8 + o - (x % 3 === 0 ? 1 : 0), x % 2 ? P.olive : P.olive3); }
      px(c, 12, 9 + o, P.olive2); px(c, 28, 9 + o, P.olive2);
      R(c, 13, 18 + o, 14, 3, hairC); R(c, 14, 21 + o, 12, 2, hairC); R(c, 16, 23 + o, 8, 2, hairC); R(c, 18, 25 + o, 4, 1, hairC);
      R(c, 17, 18 + o, 6, 1, hairC); R(c, 18, 19 + o, 4, 1, "#8a4a3a");
      for (let x = 14; x < 26; x += 2) px(c, x, 22 + o, "#4a3020");
    } else {
      R(c, 13, 6 + o, 14, 4, hairC); R(c, 15, 5 + o, 10, 1, hairC); px(c, 20, 6 + o, "#3a2618");
      R(c, 12, 9 + o, 2, 6, hairC); R(c, 26, 9 + o, 2, 6, hairC);
      R(c, 13, 8 + o, 14, 1, P.terra); px(c, 13, 8 + o, P.terra3);
      R(c, 18, 3 + o, 5, 3, hairC); // coque
      R(c, 18, 20 + o, 4, 1, "#a8564a"); px(c, 13, 18 + o, P.gold); px(c, 26, 18 + o, P.gold);
    }
  }

  /* ---------- ícones (sprites 12x12) ---------- */
  const IPAL = { k: "#1a1420", y: "#f4dc8a", g: "#e2b54a", G: "#9c7428", o: "#93a556", O: "#5b6b2e", w: "#efe6d2", W: "#b9ab8c", t: "#d9734e", T: "#a84635", b: "#6f9bd1", B: "#3f5f8a", n: "#8a5a2e", N: "#5a3a1e", s: "#c98b5e" };
  const ICONS = {
    wreath: ["....o..o....", "..oO....Oo..", ".oO......Oo.", ".O........O.", "oO........Oo", "O..........O", "oO........Oo", ".O........O.", ".oO......Oo.", "..oOo..oOo..", "....tTTt....", "...tT..Tt..."],
    scroll: ["............", ".wwwwwwwww..", "wWwwwwwwwWw.", ".wkkkkkkkw..", ".wwwwwwwww..", ".wkkkkkkw...", ".wwwwwwwww..", ".wkkkkkkkw..", ".wwwwwwwww..", "wWwwwwwwwWw.", ".wwwwwwwww..", "............"],
    column: ["gggggggggggg", ".wwwwwwwwww.", "..WwwwwwwW..", "...wWwWwW...", "...wWwWwW...", "...wWwWwW...", "...wWwWwW...", "...wWwWwW...", "...wWwWwW...", "..wwwwwwww..", ".WWWWWWWWWW.", "WWWWWWWWWWWW"],
    lens: ["...kkkk.....", "..kbbbbk....", ".kbwbbbbk...", ".kbbbbbbk...", ".kbbbbbbk...", ".kbbbbbbk...", "..kbbbbk....", "...kkkkn....", ".......nn...", "........nn..", ".........nn.", "..........n."],
    scales: [".....yy.....", "yggggggggggy", "g....gg....g", "g....gg....g", "g....gg....g", "G....gg....G", "gg...gg...gg", "GGG..gg..GGG", ".....gg.....", ".....gg.....", "...gggggg...", "..GGGGGGGG.."],
    amphora: ["....kkkk....", ".....tt.....", "..k..tt..k..", "..kktttttk..", ".ktttttttttk", "ktttkkkkkttk", "ktttttttttTk", ".ktttttttTk.", "..kttttttk..", "...ktttTk...", "....kttk....", "...kkkkkk..."],
    lyre: ["..n......n..", ".nNnnnnnnNn.", ".n........n.", ".n.y.y.y..n.", ".n.y.y.y..n.", "..ny.y.y.n..", "..ny.y.y.n..", "...nnnnnn...", "...nNNNNn...", "....nnnn....", "............", "............"],
    statue: [".....nn.....", ".....nn.....", "...nnnnnn...", "..n.nnnn.n..", "..n.nnnn.n..", "....nnnn....", "....n..n....", "....n..n....", "....n..n....", "..WWWWWWWW..", "..wwwwwwww..", ".WWWWWWWWWW."],
    bema: ["......ss....", "......ss..s.", ".....wwwwss.", "....wwwww...", "....wwwww...", "....wwwww...", ".....w.w....", ".....w.w....", "..WWWWWWWW..", "..wwwwwwww..", "..wWwWwWwW..", "..WWWWWWWW.."],
    horse: ["....kk......", "...knnk.....", "..knnnNk....", ".knnnnNNk...", "knnknnnNnk..", "knnnnnnnNnk.", ".kkk.knnnNk.", ".....knnnnk.", "....knnnnnk.", "...knnnnnnk.", "..knnnnnnnk.", "..kkkkkkkkk."],
    kylix: ["............", "............", "............", "tkkkkkkkkkkt", "ktttttttttTk", ".ktttttttTk.", "..kkTTTTkk..", ".....tt.....", ".....tt.....", "....tTTt....", "...kkkkkk...", "............"],
    stele: ["...wwwwww...", "..wwwwwwww..", "..wkkwkkww..", "..wwwwwwww..", "..wkkkwkkw..", "..wwwwwwww..", "..wkkwkkkw..", "..wwwwwwww..", "..wkkkkwkw..", "..wwwwwwwW..", ".WWWWWWWWWW.", "WWWWWWWWWWWW"],
    torch: [".....y......", "....yty.....", "....tTt.....", "...ytTty....", "....tTt.....", ".....n......", ".....n......", ".....n......", ".....n......", ".....n......", ".....n......", ".....N......"],
    wheel: ["....kkkk....", "..kk.nn.kk..", ".k...nn...k.", ".k...nn...k.", "k....nn....k", "knnnnnnnnnnk", "knnnnnnnnnnk", "k....nn....k", ".k...nn...k.", ".k...nn...k.", "..kk.nn.kk..", "....kkkk...."],
    temple: ["............", ".....ww.....", "...wwwwww...", ".wwwwwwwwww.", "WWWWWWWWWWWW", "tbtbtbtbtbtb", ".w..w..w..w.", ".w..w..w..w.", ".w..w..w..w.", ".w..w..w..w.", "wwwwwwwwwwww", "WWWWWWWWWWWW"]
  };
  const iconCache = {};
  function iconURL(name, scale) {
    scale = scale || 4;
    const key = name + "@" + scale;
    if (iconCache[key]) return iconCache[key];
    let rows = ICONS[name], pal = IPAL;
    if (name === "wreathGold") { rows = ICONS.wreath; pal = Object.assign({}, IPAL, { o: "#f4dc8a", O: "#e2b54a", t: "#d9734e", T: "#a84635" }); }
    if (!rows) return "";
    const cv = document.createElement("canvas"); cv.width = 12 * scale; cv.height = 12 * scale;
    const c = cv.getContext("2d");
    rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const col = pal[row[x]]; if (col) R(c, x * scale, y * scale, scale, scale, col); } });
    try { iconCache[key] = cv.toDataURL(); } catch (e) { iconCache[key] = ""; }
    return iconCache[key];
  }
  function meanderURL(fg, bg) {
    const rows = ["ggggggg...", "g.....g...", "g.ggg.g...", "g.g.g.g...", "g.g...g...", "g.ggggg...", "g.........", "gggggggggg"];
    const s = 2, cv = document.createElement("canvas"); cv.width = 10 * s; cv.height = 10 * s;
    const c = cv.getContext("2d"); R(c, 0, 0, 10 * s, 10 * s, bg);
    rows.forEach((row, y) => { for (let x = 0; x < 10; x++) if (row[x] === "g") R(c, x * s, (y + 1) * s, s, s, fg); });
    try { return cv.toDataURL(); } catch (e) { return ""; }
  }

  /* ---------- cenários ---------- */
  const scenes = {
    olimpia: {
      label: "Olímpia · santuário de Zeus", heroX: 34, heroY: 114,
      bg(c) {
        sky(c, ["#22305e", "#33467a", "#52638f", "#7f87a0", "#c99a6e", "#eebd78"], 80);
        circle(c, 252, 62, 13, "#f6d48f"); circle(c, 252, 62, 9, "#fbe7b4");
        ridge(c, 3, 78, 10, "#6a6c55", "#7d7f63", 0.017);
        // monte Crono com pinheiros
        ellipse(c, 34, 84, 72, 24, "#3e4d36");
        for (let x = -30; x < 104; x += 6) { const d = (x - 34) / 72; if (Math.abs(d) < 1) { const yt = 84 - 24 * Math.sqrt(1 - d * d); pine(c, x, Math.round(yt) - 2 + (x % 4 === 0 ? 2 : 0), 7); } }
        R(c, 0, 80, W, 10, "#7a7748"); specks(c, 5, 0, 80, W, 10, ["#6a683e", "#8a8756"], 120);
        R(c, 0, 80, W, 2, P.stone); for (let x = 0; x < W; x += 7) px(c, x, 80, P.stone2);
        R(c, 0, 90, W, 30, P.sand2); R(c, 0, 103, W, 8, P.sand); specks(c, 7, 0, 90, W, 30, [P.sand3, P.sand, "#c09a62"], 260);
        temple(c, { x: 14, base: 86, w: 44, n: 6, colH: 14, cw: 3, frieze: P.terra2, trig: "#2a2f4e", tymp: "#2a2f4e" });
        temple(c, { x: 102, base: 92, w: 104, n: 6, colH: 30, cw: 6, acro: true, door: "#241c2c" });
        R(c, 140, 92, 28, 2, P.marble2);
        ellipse(c, 230, 94, 13, 5, "#8a8174"); ellipse(c, 230, 91, 9, 4, "#a49b8d"); R(c, 225, 86, 10, 2, "#b8afa0");
        statue(c, 72, 98); statue(c, 86, 99); statue(c, 214, 100); statue(c, 270, 98);
        R(c, 0, 113, W, 7, P.sand3); for (let x = 3; x < W; x += 9) { px(c, x, 112, P.grass); px(c, x + 1, 111, P.grass2); }
      },
      fg(c, t) {
        cloud(c, ((t * 3) % 380) - 30, 18, 14, "#8f8aa8", "#6f6c8c"); cloud(c, ((t * 2 + 200) % 380) - 30, 30, 10, "#a99aa8", "#7f7690");
        birds(c, t, 3, 24);
        smoke(c, 230, 86, t, 16, 40, "#cfc6b8", "#8a8496");
        for (let i = 0; i < 6; i++) {
          const x = ((t * 5 + i * 13) % 380) - 40, f = Math.floor(t * 3 + i) % 2;
          if (i === 3) ox(c, x - 4, 110, f);
          else person(c, x, 110, { robe: [P.white, P.terra, P.blue2, P.white, P.gold2, P.marble2][i], frame: f });
        }
        olive(c, 290, 114, 1.4, t, 11); olive(c, 250, 110, 1, t, 12); olive(c, 4, 116, 1.2, t, 13);
        for (let i = 0; i < 5; i++) { const p = (t * 0.07 + i / 5) % 1; px(c, 300 - p * 160 + Math.sin(p * 20 + i) * 4, 70 + p * 46, i % 2 ? P.olive3 : P.olive); }
      }
    },
    estadio: {
      label: "Olímpia · o estádio", heroX: 6, heroY: 118,
      bg(c) {
        sky(c, ["#2a4a85", "#3a5f9b", "#5481b8", "#7ea3cc", "#b3c8d6"], 56);
        ridge(c, 21, 60, 10, "#6d7a5a", "#7f8c6a", 0.02);
        R(c, 0, 52, W, 32, P.grass); R(c, 0, 52, W, 1, P.olive3); specks(c, 22, 0, 52, W, 32, [P.grass2, P.olive], 200);
        R(c, 150, 62, 30, 7, P.stone); R(c, 150, 62, 30, 1, P.marble);
        R(c, 0, 84, W, 22, P.sand); specks(c, 23, 0, 84, W, 22, [P.sand2, "#f0d9a6"], 260);
        R(c, 0, 84, W, 1, P.sand3);
        R(c, 30, 85, 3, 21, P.marble2); for (let y = 86; y < 106; y += 3) px(c, 31, y, P.marble3);
        R(c, 296, 85, 3, 21, P.marble2); for (let y = 86; y < 106; y += 3) px(c, 297, y, P.marble3);
        for (let y = 86; y < 106; y += 5) { R(c, 33, y, 1, 2, P.wood); R(c, 299, y, 1, 2, P.wood); }
        R(c, 0, 106, W, 14, P.grass2); R(c, 0, 106, W, 1, P.grass);
      },
      fg(c, t) {
        cloud(c, ((t * 4) % 380) - 30, 14, 16, "#dfe6ee", "#b9c6d6"); cloud(c, ((t * 3 + 170) % 380) - 30, 26, 11, "#e8eef3", "#c3cfdc");
        birds(c, t, 2, 18);
        crowd(c, 0, W, 55, 82, t, 31, true);
        for (let i = 0; i < 3; i++) person(c, 156 + i * 7, 62, { robe: P.purple2, robe2: P.purple, frame: 0, h: 9 });
        const hairs = [P.hair, P.hair2, "#6a4a2a", P.hair, P.hair2];
        for (let i = 0; i < 5; i++) {
          const x = ((t * 46 * (1 + i * 0.05) + i * 9) % 440) - 60, y = 92 + i * 3, f = Math.floor(t * 12 + i);
          runner(c, x, y, f, i % 2 ? P.skin : P.skin2, hairs[i]);
          if (f % 2) { px(c, x - 2, y - 1, P.sand2); px(c, x - 4, y - 2, P.sand2); }
        }
        crowdBacks(c, 22, W, 112, t, 33, "#2c3424");
      }
    },
    hipodromo: {
      label: "Olímpia · o hipódromo", heroX: 300, heroY: 118,
      bg(c) {
        sky(c, ["#3a3f78", "#5a5a8a", "#8a7a90", "#c4977a", "#e8b981"], 60);
        circle(c, 60, 50, 8, "#f6d9a0");
        ridge(c, 41, 62, 12, "#676a52", "#7b7e62", 0.015);
        R(c, 0, 56, W, 26, P.grass); R(c, 0, 56, W, 1, P.olive3); specks(c, 42, 0, 56, W, 26, [P.grass2, P.olive], 160);
        R(c, 0, 82, W, 26, "#d4b27a"); specks(c, 43, 0, 82, W, 26, [P.sand3, P.sand], 300);
        temple(c, { x: 4, base: 88, w: 40, n: 6, colH: 10, cw: 2, flat: true, roof: P.terra });
        R(c, 268, 66, 4, 22, P.marble); R(c, 271, 66, 1, 22, P.marble3); R(c, 266, 64, 8, 2, P.marble2); R(c, 268, 61, 4, 3, P.bronze);
        R(c, 0, 108, W, 12, P.grass2); R(c, 0, 108, W, 1, P.grass);
      },
      fg(c, t) {
        cloud(c, ((t * 3) % 380) - 30, 20, 15, "#c9b6b8", "#a5939c");
        birds(c, t, 2, 22);
        crowd(c, 50, W, 58, 80, t, 51, true);
        const teams = [
          [["#7a4e2a", "#4a2d18"], ["#8a5a32", "#5a3519"], ["#6a4222", "#3e2414"], ["#7a4e2a", "#4a2d18"]],
          [["#e8e0cf", "#b9ab8c"], ["#d8cfbc", "#a89a7d"], ["#e8e0cf", "#b9ab8c"], ["#cfc5b0", "#9f9277"]]
        ];
        const x2 = ((t * 52 + 170) % 520) - 90, x1 = ((t * 56) % 520) - 90;
        quadriga(c, x2, 94, t, teams[1], 3);
        for (let i = 0; i < 8; i++) { const p = (t * 1.5 + i / 8) % 1; R(c, x2 - p * 22, 92 - p * 4 + Math.sin(i) * 2, 1 + p * 2, 1 + p * 2, p < 0.5 ? P.sand : P.sand2); }
        quadriga(c, x1, 104, t, teams[0], 7);
        for (let i = 0; i < 8; i++) { const p = (t * 1.5 + i / 8) % 1; R(c, x1 - p * 22, 102 - p * 4 + Math.sin(i) * 2, 1 + p * 2, 1 + p * 2, p < 0.5 ? P.sand : P.sand2); }
      }
    },
    atenas: {
      label: "Atenas · a Acrópole", heroX: 290, heroY: 116,
      bg(c) {
        sky(c, ["#2a2350", "#46305f", "#7a3d5e", "#b8574f", "#e08a58", "#f2c27a"], 74);
        circle(c, 60, 74, 14, "#f8d890"); circle(c, 60, 74, 10, "#fbe6b0");
        R(c, 0, 72, W, 8, "#3f5f8a");
        ridge(c, 61, 80, 9, "#4e3f66", "#5e4f76", 0.02);
        const rockTop = (x) => (x < 126 ? 52 + (126 - x) * 1.1 : (x > 256 ? 52 + (x - 256) * 1.1 : 52));
        for (let x = 96; x < 290; x++) {
          const yt = Math.round(rockTop(x)); if (yt >= 92) continue;
          R(c, x, yt, 1, 92 - yt, "#8f7658");
          if ((x * 7) % 11 < 2) R(c, x, yt + 6, 1, 92 - yt - 6, "#6f5a44");
          px(c, x, yt, "#b8a07a");
          if (x > 230) R(c, x, yt + 2, 1, 92 - yt - 2, "#7a6449");
        }
        for (let y = 60; y < 92; y += 6) for (let x = 100; x < 286; x += 1) if (rockTop(x) < y && ((x + y) % 9 === 0)) R(c, x, y, 4, 1, "#a88f6e");
        R(c, 124, 50, 134, 3, "#b8a07a"); R(c, 124, 50, 134, 1, "#d2bc94");
        temple(c, { x: 182, base: 51, w: 62, n: 8, colH: 13, cw: 3, frieze: P.terra2, tymp: "#2f3f6e" });
        temple(c, { x: 132, base: 51, w: 24, n: 4, colH: 8, cw: 2, flat: true, roof: P.marble2 });
        R(c, 165, 32, 1, 18, P.bronze3); R(c, 163, 40, 3, 10, P.bronze); R(c, 163, 38, 3, 2, P.bronze3); ellipse(c, 162, 44, 2, 3, P.bronze2);
        const r = rng(62);
        for (let row = 0; row < 3; row++) {
          for (let x = -4; x < W; x += 8 + Math.floor(r() * 7)) {
            const y = 86 + row * 5 + Math.floor(r() * 3), w = 7 + Math.floor(r() * 6), h = 5 + Math.floor(r() * 3);
            R(c, x, y, w, h, r() < 0.6 ? "#e2d6bc" : "#cdb48a"); R(c, x + w - 1, y, 1, h, "#a8957a");
            R(c, x - 1, y - 2, w + 2, 2, r() < 0.5 ? P.terra : P.terra2); px(c, x + 2, y + 2, "#3a2a2a");
          }
        }
        R(c, 0, 101, W, 19, P.sand2); specks(c, 63, 0, 101, W, 19, [P.sand3, P.sand], 160);
        temple(c, { x: 6, base: 114, w: 92, n: 10, colH: 17, cw: 3, flat: true, roof: P.terra, shadow: "#4a3a3a" });
        statue(c, 132, 114, true);
      },
      fg(c, t) {
        cloud(c, ((t * 2) % 380) - 30, 20, 16, "#c86a64", "#9a4f5c"); cloud(c, ((t * 1.5 + 220) % 380) - 30, 34, 12, "#e08a6a", "#b0636a");
        for (let i = 0; i < 10; i++) { if (Math.sin(t * 3 + i * 1.7) > 0.5) R(c, 30 + i * 29, 73 + (i % 3) * 2, 2, 1, "#f2c27a"); }
        if (Math.sin(t * 2) > 0.92) { px(c, 165, 31, "#fff6d0"); px(c, 164, 32, "#fff6d0"); px(c, 166, 32, "#fff6d0"); }
        birds(c, t, 3, 26);
        for (let i = 0; i < 4; i++) { const s = Math.round(Math.sin(t * 2.4 + i * 0.7)); person(c, 196 + i * 8 + s, 114, { robe: [P.white, P.blue2, P.white, P.terra][i], frame: 0, h: 11 }); }
        person(c, 238, 114, { robe: P.gold2, frame: 0, h: 11 }); line(c, 242, 104, 246, 101, P.wood2); line(c, 242, 105, 247, 103, P.wood2);
        smoke(c, 70, 86, t, 8, 18, "#b9a4a0", "#8a7580");
      }
    },
    celebracao: {
      label: "Olímpia · noite de celebração", heroX: 206, heroY: 106,
      bg(c) {
        sky(c, ["#0d1230", "#161c42", "#232857", "#3a3364", "#5e3e66", "#8a4e5e"], 76);
        circle(c, 262, 24, 9, "#efe6c8"); px(c, 259, 22, "#d8cfae"); R(c, 264, 26, 2, 2, "#d8cfae"); px(c, 261, 28, "#d8cfae");
        ridge(c, 81, 80, 8, "#2a2440", "#3a3250", 0.02);
        temple(c, { x: 70, base: 88, w: 180, n: 8, colH: 30, cw: 6, acro: true, m: "#cbb999", m2: "#a8957a", m3: "#7a6a58", shadow: "#1e1628", frieze: "#6e2e24", trig: "#1f2846", tymp: "#1f2846" });
        R(c, 0, 88, W, 32, "#4a3a32"); specks(c, 82, 0, 88, W, 32, ["#3e3029", "#5a4838"], 200);
        R(c, 0, 100, W, 6, "#5a4838");
        R(c, 150, 92, 20, 8, P.marble2); R(c, 148, 90, 24, 2, P.marble); R(c, 150, 99, 20, 1, P.marble3);
        R(c, 98, 100, 22, 3, P.marble3); R(c, 98, 100, 22, 1, P.marble2);
        R(c, 39, 70, 2, 34, P.wood); R(c, 279, 70, 2, 34, P.wood);
      },
      fg(c, t) {
        for (let i = 0; i < 40; i++) { const sx = (i * 73) % W, sy = (i * 37) % 60; if (Math.sin(t * 3 + i) > 0.2) px(c, sx, sy, Math.sin(t * 2 + i * 3) > 0.7 ? "#fff6d0" : "#9aa0c8"); }
        glow(c, 40, 66, 9, "rgba(240,180,90,0.35)", t); glow(c, 280, 66, 9, "rgba(240,180,90,0.35)", t);
        flame(c, 40, 70, t, 1); flame(c, 280, 70, t + 0.3, 1);
        glow(c, 160, 84, 11, "rgba(240,160,80,0.3)", t);
        flame(c, 156, 90, t, 2); flame(c, 164, 90, t + 0.2, 1);
        smoke(c, 160, 80, t, 14, 50, "#6a6280", "#4a4466");
        for (let i = 0; i < 10; i++) { const p = (t * 0.6 + i / 10) % 1; px(c, 160 + Math.sin(i * 3 + p * 6) * 6, 86 - p * 30, p < 0.5 ? P.gold3 : P.gold); }
        // vencedor com coroa e fitas (tainíai)
        const up = Math.floor(t * 2) % 2;
        person(c, 107, 100, { robe: P.white, robe2: P.marble2, h: 12, arms: true, up: up });
        R(c, 107, 87 - up, 4, 1, P.olive3); px(c, 106, 88 - up, P.olive);
        for (let k = 0; k < 6; k++) px(c, 111 + k, 89 - up + Math.round(Math.sin(t * 6 + k) * 1), k < 3 ? P.terra : P.terra3);
        crowdBacks(c, 0, W, 112, t, 91, "#140f1e");
        for (let i = 0; i < 26; i++) {
          const p = (t * 0.09 + i / 26) % 1, x = (i * 53 + Math.sin(p * 9 + i) * 10 + p * 30) % W, y = p * 112;
          R(c, x, y, i % 3 ? 2 : 1, 1, i % 3 === 0 ? "#e38aa0" : (i % 3 === 1 ? P.olive3 : P.olive));
        }
      }
    }
  };

  /* ---------- gerenciador ---------- */
  let canvas = null, ctx = null, cur = null, heroId = null, trans = null, last = 0;
  const bgCache = {}, portraits = [];
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  let fxCanvas = null, fxCtx = null, parts = [], fxDirty = false;

  function getBg(name) {
    if (!bgCache[name]) {
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      scenes[name].bg(cv.getContext("2d")); bgCache[name] = cv;
    }
    return bgCache[name];
  }
  function drawScene(c, name, t) {
    const s = scenes[name]; if (!s) return;
    c.drawImage(getBg(name), 0, 0); s.fg(c, t); hero(c, heroId, s.heroX, s.heroY, t);
  }
  function blockOrder() {
    const out = []; for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) out.push({ x, y });
    const r = rng(99); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const tmp = out[i]; out[i] = out[j]; out[j] = tmp; }
    return out;
  }
  const ORDER = blockOrder();
  function setScene(name, heroIdArg) {
    if (heroIdArg !== undefined) heroId = heroIdArg;
    if (!scenes[name] || name === cur) return;
    if (cur && canvas && !reduced) {
      const snap = document.createElement("canvas"); snap.width = W; snap.height = H; snap.getContext("2d").drawImage(canvas, 0, 0);
      trans = { snap, start: performance.now() };
    }
    cur = name;
  }
  function setHero(id) { heroId = id; }
  function attachPortrait(cv, id) { cv.width = 40; cv.height = 40; portraits.push({ cv, id, ctx: cv.getContext("2d") }); portrait(portraits[portraits.length - 1].ctx, id, 0); }

  function burst(x, y, kind, n) {
    if (!fxCanvas || reduced) return;
    const S = 3, cols = kind === "leaf" ? [P.olive3, P.olive, P.olive4, P.gold3] : [P.gold3, P.gold, "#fff6d0", P.terra3];
    for (let i = 0; i < (n || 40); i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.4;
      parts.push({ x: x / S, y: y / S, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.6, life: 40 + Math.random() * 40, col: cols[(Math.random() * cols.length) | 0], s: Math.random() < 0.3 ? 2 : 1, leaf: kind === "leaf" });
    }
  }
  function resizeFx() {
    if (!fxCanvas) return;
    fxCanvas.width = Math.ceil(window.innerWidth / 3); fxCanvas.height = Math.ceil(window.innerHeight / 3);
  }
  function stepFx() {
    if (!fxCtx) return;
    if (!parts.length) { if (fxDirty) { fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); fxDirty = false; } return; }
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); fxDirty = true;
    parts = parts.filter(p => p.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += p.leaf ? 0.03 : 0.06; p.vx *= p.leaf ? 0.97 : 0.985; if (p.leaf) p.x += Math.sin(p.life * 0.3) * 0.3;
      p.life--; if (p.life < 10 && p.life % 2) continue;
      fxCtx.fillStyle = p.col; fxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    }
  }

  function frame(now) {
    if (now - last >= 50) {
      last = now;
      const t = reduced ? 2 : now / 1000;
      if (ctx && cur) {
        drawScene(ctx, cur, t);
        if (trans) {
          const p = Math.max(0, (now - trans.start) / 700);
          if (p >= 1) trans = null;
          else { const k = Math.floor(p * ORDER.length); for (let i = k; i < ORDER.length; i++) { const b = ORDER[i]; ctx.drawImage(trans.snap, b.x, b.y, 8, 8, b.x, b.y, 8, 8); } }
        }
      }
      for (let i = portraits.length - 1; i >= 0; i--) {
        const pr = portraits[i];
        if (!pr.cv.isConnected) { portraits.splice(i, 1); continue; }
        portrait(pr.ctx, pr.id, t);
      }
      stepFx();
    }
    requestAnimationFrame(frame);
  }

  function init(stageCanvas, fx) {
    canvas = stageCanvas; canvas.width = W; canvas.height = H; ctx = canvas.getContext("2d");
    if (fx) { fxCanvas = fx; fxCtx = fx.getContext("2d"); resizeFx(); window.addEventListener("resize", resizeFx); }
    requestAnimationFrame(frame);
  }

  return { init, setScene, setHero, attachPortrait, burst, iconURL, meanderURL, sceneLabel: (n) => (scenes[n] ? scenes[n].label : ""), reduced };
})();

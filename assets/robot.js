/* =====================================================================
   LAPANGAN ROBOT
   Robot holonomik tiga roda omni. Kecepatan tiap roda dihitung dengan
   kinematika balik:
       Vi = -sin(ai) * Vx + cos(ai) * Vy + R * w
   ai = sudut posisi roda ke-i, w = kecepatan putar badan robot.
   ===================================================================== */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const hero = $("#beranda"), kanvas = $("#lapangan-kanvas"), area = $("#lapangan"), foto = $("#foto");
  const g = kanvas.getContext("2d");
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RODA = [Math.PI / 3, -Math.PI / 3, Math.PI];      // V1, V2, V3 relatif terhadap arah depan
  const NAMA_RODA = ["V1", "V2", "V3"];

  let L = { x: 0, y: 0, w: 1, h: 1 };                     // lapangan, dalam piksel kanvas
  let rintangan = [];                                     // badan pada foto
  let R = 24, rb = 9, vmax = 400, gawang = { x: 0, w: 0, d: 22 };
  let warna = "#5a16d8";
  let robot, bola, kiper;
  let target = null, tuas = null, tekan = new Set();
  let otomatis = false, demo = false, sedangMain = false;
  let skor = 0, golT = 0, waktuBawa = 0, jeda = 0, macet = 0, tampil = true, terakhir = 0, hudT = 0;
  let v = [0, 0, 0];

  const batas = (n, a, b) => Math.max(a, Math.min(b, n));
  const selisihSudut = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

  /* ---------- Ukuran ---------- */
  function ukur() {
    const h = hero.getBoundingClientRect(), a = area.getBoundingClientRect(), f = foto.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    kanvas.width = Math.round(h.width * dpr); kanvas.height = Math.round(h.height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const lama = L;
    L = { x: a.left - h.left, y: a.top - h.top + 26, w: a.width, h: a.height - 26 };
    R = batas(L.w * 0.047, 19, 34); rb = R * 0.36; vmax = Math.max(L.w * 0.72, 300);
    gawang = { w: L.w * 0.32, x: L.x + L.w * 0.34, d: 22 };
    const fx = f.left - h.left, fy = f.top - h.top;
    rintangan = f.width > 10 ? [{ x: fx + f.width * 0.06, y: fy + f.height * 0.42, w: L.x + L.w - fx - f.width * 0.06, h: f.height }] : [];
    if (!robot) mulai();
    else [robot, bola, kiper].forEach((o) => {
      o.x = L.x + ((o.x - lama.x) / lama.w) * L.w; o.y = L.y + ((o.y - lama.y) / lama.h) * L.h;
    });
    kiper.y = L.y + R * 1.7;
  }

  function mulai() {
    robot = { x: L.x + L.w * 0.16, y: L.y + L.h * 0.84, vx: 0, vy: 0, h: -Math.PI / 2, w: 0, putar: [0, 0, 0] };
    kiper = { x: L.x + L.w / 2, y: L.y + R * 1.7 };
    taruhBola();
  }
  function taruhBola() {
    bola = { x: L.x + L.w * 0.27, y: L.y + L.h * 0.5, vx: 0, vy: 0, milik: false };
    waktuBawa = 0; jeda = 0; macet = 0;
  }

  /* ---------- Tabrakan lingkaran dengan persegi ---------- */
  function dorong(o, r, pantul) {
    for (const k of rintangan) {
      const px = batas(o.x, k.x, k.x + k.w), py = batas(o.y, k.y, k.y + k.h);
      let dx = o.x - px, dy = o.y - py, d = Math.hypot(dx, dy);
      if (d >= r) continue;
      if (d === 0) {                                      // terlanjur di dalam: keluar lewat sisi terdekat
        const kiri = o.x - k.x, atas = o.y - k.y;
        if (kiri < atas) { o.x = k.x - r; dx = -1; dy = 0; } else { o.y = k.y - r; dx = 0; dy = -1; }
      } else { dx /= d; dy /= d; o.x = px + dx * r; o.y = py + dy * r; }
      const n = o.vx * dx + o.vy * dy;
      if (n < 0) { o.vx -= (1 + pantul) * n * dx; o.vy -= (1 + pantul) * n * dy; }
    }
  }

  /* Titik sasaran di gawang: sisi yang paling jauh dari kiper */
  function bidik() {
    const sisi = kiper.x > gawang.x + gawang.w / 2 ? 0.16 : 0.84;
    return { x: gawang.x + gawang.w * sisi, y: L.y - 10 };
  }

  function tendang() {
    if (!bola.milik) return;
    bola.milik = false; jeda = 0.45; waktuBawa = 0;
    const s = L.h * 1.75;
    bola.vx = Math.cos(robot.h) * s + robot.vx * 0.2; bola.vy = Math.sin(robot.h) * s + robot.vy * 0.2;
  }

  /* Pengemudi otomatis: kejar bola, hindari foto, bidik, tendang */
  function rencana() {
    if (golT > 0) return null;
    let t = bola.milik ? { x: L.x + L.w * (kiper.x > L.x + L.w / 2 ? 0.36 : 0.6), y: L.y + L.h * 0.36 } : { x: bola.x, y: bola.y };
    const k = rintangan[0];
    if (k && robot.y > k.y - R && t.x > k.x - R && robot.x < k.x) t = { x: k.x - R * 1.6, y: k.y - R * 1.6 };
    if (bola.milik) {
      const b = bidik(), arah = Math.atan2(b.y - robot.y, b.x - robot.x);
      if (waktuBawa > 0.7 && robot.y < L.y + L.h * 0.55 && Math.abs(selisihSudut(arah, robot.h)) < 0.05) tendang();
    }
    return t;
  }

  /* ---------- Satu langkah simulasi ---------- */
  function langkah(dt) {
    let ix = 0, iy = 0;
    if (tekan.has("kiri")) ix--; if (tekan.has("kanan")) ix++; if (tekan.has("atas")) iy--; if (tekan.has("bawah")) iy++;
    const n = Math.hypot(ix, iy); if (n) { ix /= n; iy /= n; }
    if (tuas) { ix = tuas.x; iy = tuas.y; }
    const t = otomatis || demo ? rencana() : target;
    if (!ix && !iy && t) {
      const dx = t.x - robot.x, dy = t.y - robot.y, d = Math.hypot(dx, dy);
      if (d > 2) { const s = Math.min(1, (d * 5.5) / vmax); ix = (dx / d) * s; iy = (dy / d) * s; }
    }
    const a = 1 - Math.exp(-dt * 9);
    robot.vx += (ix * vmax - robot.vx) * a; robot.vy += (iy * vmax - robot.vy) * a;

    // Badan berputar ke bola, atau ke gawang kalau bola sudah dibawa
    const s = bola.milik ? bidik() : bola;
    const beda = golT > 0 ? 1.2 : selisihSudut(Math.atan2(s.y - robot.y, s.x - robot.x), robot.h);
    robot.w += (batas(beda * 9, -7, 7) - robot.w) * (1 - Math.exp(-dt * 14));
    robot.h += robot.w * dt;
    robot.x += robot.vx * dt; robot.y += robot.vy * dt;
    robot.x = batas(robot.x, L.x + R, L.x + L.w - R);
    robot.y = batas(robot.y, L.y + R * 3.4, L.y + L.h - R);
    dorong(robot, R, 0);

    // Kinematika balik
    for (let i = 0; i < 3; i++) {
      const s = robot.h + RODA[i];
      v[i] = -Math.sin(s) * robot.vx + Math.cos(s) * robot.vy + R * robot.w;
      robot.putar[i] = (robot.putar[i] + v[i] * dt * 0.5) % 1000;
    }

    // Kiper
    if (sedangMain || demo || otomatis) {
      const kx = batas(bola.x, gawang.x + R * 0.4, gawang.x + gawang.w - R * 0.4);
      kiper.x += batas(kx - kiper.x, -L.w * 0.17 * dt, L.w * 0.17 * dt);
    }

    // Bola
    jeda = Math.max(0, jeda - dt);
    if (bola.milik) {
      waktuBawa += dt;
      const j = R + rb * 0.55;
      bola.x = batas(robot.x + Math.cos(robot.h) * j, L.x + rb, L.x + L.w - rb);
      bola.y = batas(robot.y + Math.sin(robot.h) * j, L.y + rb, L.y + L.h - rb);
      bola.vx = robot.vx; bola.vy = robot.vy;
      dorong(bola, rb, 0);
    } else {
      bola.x += bola.vx * dt; bola.y += bola.vy * dt;
      const gesek = Math.exp(-dt * 0.9); bola.vx *= gesek; bola.vy *= gesek;
      const diMulut = bola.x > gawang.x + rb && bola.x < gawang.x + gawang.w - rb;
      if (bola.x < L.x + rb) { bola.x = L.x + rb; bola.vx = Math.abs(bola.vx) * 0.75; }
      if (bola.x > L.x + L.w - rb) { bola.x = L.x + L.w - rb; bola.vx = -Math.abs(bola.vx) * 0.75; }
      if (bola.y > L.y + L.h - rb) { bola.y = L.y + L.h - rb; bola.vy = -Math.abs(bola.vy) * 0.75; }
      if (bola.y < L.y + rb && !diMulut && golT <= 0) { bola.y = L.y + rb; bola.vy = Math.abs(bola.vy) * 0.75; }
      if (golT > 0) { bola.y = Math.max(bola.y, L.y - gawang.d + rb); bola.vx *= 0.8; bola.x = batas(bola.x, gawang.x + rb, gawang.x + gawang.w - rb); }
      else if (diMulut && bola.y < L.y - rb * 0.6) gol();
      dorong(bola, rb, 0.7);
      benturKiper();
      const dx = bola.x - robot.x, dy = bola.y - robot.y, d = Math.hypot(dx, dy) || 1;
      if (d < R + rb + 4 && golT <= 0) {
        if (jeda === 0 && Math.abs(selisihSudut(Math.atan2(dy, dx), robot.h)) < 0.7) { bola.milik = true; waktuBawa = 0; }
        else if (d < R + rb) {
          bola.x = robot.x + (dx / d) * (R + rb); bola.y = robot.y + (dy / d) * (R + rb);
          const u = (bola.vx - robot.vx) * (dx / d) + (bola.vy - robot.vy) * (dy / d);
          if (u < 0) { bola.vx -= 1.5 * u * (dx / d); bola.vy -= 1.5 * u * (dy / d); }
        }
      }
      // Bola di belakang garis yang tak terjangkau robot: kembalikan ke tengah
      macet = golT <= 0 && bola.y < L.y + R * 2.2 && Math.hypot(bola.vx, bola.vy) < 30 ? macet + dt : 0;
      if (macet > 0.8) { bola.vy = L.h * 0.7; bola.vx = (L.x + L.w * 0.3 - bola.x) * 0.6; macet = 0; }
    }

    if (golT > 0) {
      golT -= dt;
      if (golT <= 0) { taruhBola(); if (demo) { demo = false; } }
    }
  }

  function benturKiper() {
    const dx = bola.x - kiper.x, dy = bola.y - kiper.y, d = Math.hypot(dx, dy) || 1, r = R * 0.95 + rb;
    if (d >= r) return;
    bola.x = kiper.x + (dx / d) * r; bola.y = kiper.y + (dy / d) * r;
    const u = (bola.vx * dx + bola.vy * dy) / d;
    if (u < 0) { bola.vx -= 1.6 * u * (dx / d); bola.vy -= 1.6 * u * (dy / d); }
  }

  function gol() {
    golT = 1.5;
    if (!demo) { skor++; $("#skor").textContent = skor; }
  }

  /* ---------- Gambar ---------- */
  const putih = (a) => "rgba(255,255,255," + a + ")";

  function gambar() {
    const W = kanvas.clientWidth, H = kanvas.clientHeight;
    g.fillStyle = warna; g.fillRect(0, 0, W, H);
    // Pita karpet
    const lebar = L.w / 6;
    g.fillStyle = "rgba(0,0,0,.075)";
    for (let i = -Math.ceil(L.x / lebar) - 1; L.x + i * lebar < W; i++) if (((i % 2) + 2) % 2) g.fillRect(L.x + i * lebar, 0, lebar, H);

    const cx = L.x + L.w / 2, t = Math.max(2.5, L.w * 0.005);
    g.lineWidth = t; g.strokeStyle = putih(0.85); g.lineJoin = "round";
    g.strokeRect(L.x, L.y, L.w, L.h);
    g.strokeRect(L.x + L.w * 0.18, L.y, L.w * 0.64, L.h * 0.3);
    g.strokeRect(L.x + L.w * 0.29, L.y, L.w * 0.42, L.h * 0.13);
    g.beginPath(); g.arc(cx, L.y + L.h, L.w * 0.19, Math.PI, 0); g.stroke();
    g.beginPath(); g.arc(cx, L.y + L.h * 0.3, L.w * 0.09, 0.0, Math.PI); g.stroke();
    g.fillStyle = putih(0.85); g.beginPath(); g.arc(cx, L.y + L.h * 0.21, t * 1.4, 0, 7); g.fill();

    // Gawang
    g.save(); g.beginPath(); g.rect(gawang.x, L.y - gawang.d, gawang.w, gawang.d); g.clip();
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(gawang.x, L.y - gawang.d, gawang.w, gawang.d);
    g.strokeStyle = putih(0.4); g.lineWidth = 1; g.beginPath();
    for (let x = -gawang.d; x < gawang.w + gawang.d; x += 9) {
      g.moveTo(gawang.x + x, L.y); g.lineTo(gawang.x + x + gawang.d, L.y - gawang.d);
      g.moveTo(gawang.x + x, L.y - gawang.d); g.lineTo(gawang.x + x + gawang.d, L.y);
    }
    g.stroke(); g.restore();
    g.strokeStyle = "#fff"; g.lineWidth = t * 1.6; g.beginPath();
    g.moveTo(gawang.x, L.y); g.lineTo(gawang.x, L.y - gawang.d); g.lineTo(gawang.x + gawang.w, L.y - gawang.d); g.lineTo(gawang.x + gawang.w, L.y); g.stroke();

    if (golT > 0) {
      g.save(); g.globalAlpha = Math.min(1, golT * 2);
      g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
      const teks = window.LAPANGAN.teksGol, u = L.w * 0.24;
      g.font = "800 " + u + "px Saira, Arial, sans-serif";
      const m = g.measureText(teks).width; g.translate(cx, L.y + L.h * 0.46); g.scale(Math.min(1.25, (L.w * 0.86) / m), 1);
      g.fillText(teks, 0, 0); g.restore();
    }

    // Kiper
    g.fillStyle = "rgba(0,0,0,.25)"; lingkar(kiper.x + 3, kiper.y + 5, R * 0.95);
    g.fillStyle = "#fff"; lingkar(kiper.x, kiper.y, R * 0.95);
    g.fillStyle = "#1b1a2c"; lingkar(kiper.x, kiper.y, R * 0.62);
    g.fillStyle = "#fff"; g.fillRect(kiper.x - R * 0.3, kiper.y - R * 0.09, R * 0.6, R * 0.18);

    gambarBola(); gambarRobot();
  }

  function lingkar(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }

  function gambarBola() {
    g.fillStyle = "rgba(0,0,0,.28)"; lingkar(bola.x + 2, bola.y + 4, rb);
    g.fillStyle = "#ffd21f"; lingkar(bola.x, bola.y, rb);
    g.fillStyle = "rgba(255,255,255,.75)"; lingkar(bola.x - rb * 0.3, bola.y - rb * 0.35, rb * 0.28);
  }

  function gambarRobot() {
    const r = robot;
    g.fillStyle = "rgba(0,0,0,.28)"; lingkar(r.x + 4, r.y + 7, R * 1.02);
    g.save(); g.translate(r.x, r.y); g.rotate(r.h);
    // Roda omni
    for (let i = 0; i < 3; i++) {
      g.save(); g.rotate(RODA[i]); g.translate(R * 0.93, 0);
      const p = R * 0.86, l = R * 0.36;
      g.fillStyle = "#0f0e1a"; g.beginPath(); g.roundRect(-l / 2, -p / 2, l, p, 3); g.fill();
      g.beginPath(); g.rect(-l / 2, -p / 2, l, p); g.clip();
      g.strokeStyle = "#a9a6c4"; g.lineWidth = 2;
      const jarak = p / 4, geser = ((r.putar[i] % jarak) + jarak) % jarak;
      g.beginPath(); for (let y = -p / 2 - jarak; y < p; y += jarak) { g.moveTo(-l / 2, y + geser); g.lineTo(l / 2, y + geser); } g.stroke();
      g.restore();
    }
    // Pelat badan dengan mulut penendang di depan
    const m = 0.42;
    g.fillStyle = "#1b1a2c"; g.beginPath(); g.arc(0, 0, R * 0.92, m, Math.PI * 2 - m); g.lineTo(R * 0.62, -R * 0.3); g.lineTo(R * 0.62, R * 0.3); g.closePath(); g.fill();
    g.strokeStyle = "#ffd21f"; g.lineWidth = R * 0.12; g.beginPath(); g.arc(0, 0, R * 0.6, 0.75, Math.PI * 2 - 0.75); g.stroke();
    // Poros motor ke tiap roda
    g.strokeStyle = "#8f8bb0"; g.lineWidth = R * 0.13; g.lineCap = "round";
    for (const a of RODA) { g.beginPath(); g.moveTo(Math.cos(a) * R * 0.14, Math.sin(a) * R * 0.14); g.lineTo(Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.5); g.stroke(); }
    g.fillStyle = "#fff"; lingkar(0, 0, R * 0.2);
    g.restore();

    // Vektor kecepatan roda
    g.lineWidth = Math.max(2, R * 0.09); g.lineCap = "round"; g.strokeStyle = g.fillStyle = "#ffd21f";
    g.font = "700 " + Math.max(12, R * 0.48) + "px Saira, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = 0; i < 3; i++) {
      const p = (v[i] / vmax) * R * 2.1; if (Math.abs(p) < 4) continue;
      const s = r.h + RODA[i], x = r.x + Math.cos(s) * R * 1.32, y = r.y + Math.sin(s) * R * 1.32;
      const ex = x - Math.sin(s) * p, ey = y + Math.cos(s) * p, k = Math.atan2(ey - y, ex - x), q = R * 0.24;
      g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey);
      g.moveTo(ex - Math.cos(k - 0.55) * q, ey - Math.sin(k - 0.55) * q); g.lineTo(ex, ey); g.lineTo(ex - Math.cos(k + 0.55) * q, ey - Math.sin(k + 0.55) * q); g.stroke();
      if (Math.abs(p) > R * 0.7) g.fillText(NAMA_RODA[i], ex + Math.cos(s) * R * 0.5, ey + Math.sin(s) * R * 0.5);
    }
  }

  /* ---------- Angka V1, V2, V3 ---------- */
  const batang = [...document.querySelectorAll(".roda i")], angka = [...document.querySelectorAll(".roda .angka")];
  function hud() {
    for (let i = 0; i < 3; i++) {
      const p = batas(v[i] / (vmax * 1.3), -1, 1) * 50;
      batang[i].style.left = (p < 0 ? 50 + p : 50) + "%"; batang[i].style.right = (p < 0 ? 50 : 50 - p) + "%";
      const ms = v[i] / (R * 4);                          // diameter robot dianggap 0,5 m
      angka[i].textContent = (Math.abs(ms) < 0.05 ? 0 : ms).toLocaleString(document.documentElement.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }
  }

  function putaran(now) {
    requestAnimationFrame(putaran);
    if (!tampil || document.hidden) { terakhir = now; return; }
    let dt = Math.min(0.05, (now - terakhir) / 1000 || 0); terakhir = now;
    while (dt > 0) { const s = Math.min(dt, 1 / 120); langkah(s); dt -= s; }
    gambar();
    if (now - hudT > 70) { hud(); hudT = now; }
  }

  /* ---------- Masukan pengunjung ---------- */
  function ambilAlih() { demo = false; sedangMain = true; if (otomatis) aturOtomatis(false); }
  function aturOtomatis(b) {
    otomatis = b; demo = false; target = null;
    $("#otomatis").setAttribute("aria-pressed", b);
  }
  const titik = (e) => { const h = kanvas.getBoundingClientRect(); return { x: e.clientX - h.left, y: e.clientY - h.top }; };

  area.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || otomatis) return;
    demo = false; sedangMain = true; target = titik(e);
  });
  area.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") target = null; });
  area.addEventListener("click", (e) => {
    ambilAlih();
    if (e.pointerType === "touch") target = titik(e); else tendang();
  });
  const PETA = { ArrowLeft: "kiri", ArrowRight: "kanan", ArrowUp: "atas", ArrowDown: "bawah", a: "kiri", d: "kanan", w: "atas", s: "bawah" };
  area.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = PETA[e.key] || PETA[e.key.toLowerCase()];
    if (k) { e.preventDefault(); ambilAlih(); target = null; tekan.add(k); }
    else if (e.key === " ") { e.preventDefault(); ambilAlih(); tendang(); }
  });
  area.addEventListener("keyup", (e) => { const k = PETA[e.key] || PETA[e.key.toLowerCase()]; if (k) tekan.delete(k); });
  area.addEventListener("blur", () => tekan.clear());

  const elTuas = $("#tuas"), tombolTuas = elTuas.firstElementChild;
  function geserTuas(e) {
    const b = elTuas.getBoundingClientRect(), r = b.width / 2;
    let x = (e.clientX - b.left - r) / r, y = (e.clientY - b.top - r) / r; const d = Math.hypot(x, y);
    if (d > 1) { x /= d; y /= d; }
    tuas = { x, y }; target = null;
    tombolTuas.style.transform = "translate(" + x * r * 0.62 + "px," + y * r * 0.62 + "px)";
  }
  elTuas.addEventListener("pointerdown", (e) => { elTuas.setPointerCapture(e.pointerId); ambilAlih(); geserTuas(e); });
  elTuas.addEventListener("pointermove", (e) => { if (tuas) geserTuas(e); });
  ["pointerup", "pointercancel"].forEach((n) => elTuas.addEventListener(n, () => { tuas = null; tombolTuas.style.transform = ""; }));
  $("#tendang").addEventListener("click", () => { ambilAlih(); tendang(); });
  $("#otomatis").addEventListener("click", () => aturOtomatis(!otomatis));

  /* ---------- Mulai ---------- */
  window.LAPANGAN = {
    teksGol: "GOL!",
    perbaruiWarna() { warna = getComputedStyle(document.documentElement).getPropertyValue("--lapangan").trim() || warna; },
    keadaan: () => ({ robot, bola, kiper, skor }),
    fokus() { area.focus({ preventScroll: true }); }
  };
  window.LAPANGAN.perbaruiWarna();
  ukur();
  new ResizeObserver(ukur).observe(area);
  new ResizeObserver(ukur).observe(hero);
  foto.addEventListener("load", ukur);
  new IntersectionObserver((e) => { tampil = e[0].isIntersecting; }).observe(hero);
  if (!tenang) setTimeout(() => { if (!sedangMain && !otomatis) demo = true; }, 900);   // satu contoh serangan, lalu diam
  requestAnimationFrame(putaran);
})();

/* =====================================================================
   PEMINDAI SERTIFIKAT
   Sertifikat berjalan ke kiri melewati garis pemindai. Bagian yang sudah
   lewat larut menjadi partikel dan berganti menjadi teks isinya.
   ===================================================================== */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const jalur = $("#jalur"), tempatKartu = $("#jalur-kartu"), tempatTeks = $("#jalur-teks"), kanvas = $("#jalur-fx"), garis = $("#garis");
  const g = kanvas.getContext("2d");
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ATAS = 56;                                        // ruang di atas kartu untuk partikel dan lencana
  const SEL = 3;                                          // ukuran kotak partikel

  let daftar = [], isi = [], n = 0, saatBuka = () => {}, saatGanti = () => {};
  let W = 1, T = 300, celah = 40, Lx = 0, periode = 1, terlebar = 1;
  let off = 0, laju = 0, tujuan = null, pelan = 0, diAtas = 0, jeda = tenang, kini = -1;
  let seret = null, percik = [], warna = [], tampil = false, terakhir = 0;

  const batas = (v, a, b) => Math.max(a, Math.min(b, v));
  const mod = (a, b) => ((a % b) + b) % b;
  const acak = (a, b, c) => {                             // angka tetap 0..1 untuk tiap kotak
    let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  /* ---------- Susun kartu ---------- */
  function elemen(tag, kelas, teks) { const e = document.createElement(tag); if (kelas) e.className = kelas; if (teks) e.textContent = teks; return e; }

  function susun() {
    W = jalur.clientWidth; T = parseFloat(getComputedStyle(jalur).getPropertyValue("--tinggi")) || 380;
    celah = W < 700 ? 24 : 48; Lx = W / 2;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    kanvas.width = W * dpr; kanvas.height = (T + ATAS * 2) * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const lebar = (d) => Math.round(T * (d.rasio || 1.41));
    const satu = daftar.reduce((a, d) => a + lebar(d) + celah, 0);
    terlebar = Math.max(...daftar.map(lebar)) + celah;
    const ulang = Math.max(1, Math.ceil((W + terlebar * 2) / satu));
    if (isi.length !== n * ulang) {
      tempatKartu.replaceChildren(); tempatTeks.replaceChildren(); isi = [];
      for (let u = 0; u < ulang; u++) daftar.forEach((d, i) => {
        const kartu = elemen("div", "s-kartu"), img = elemen("img"); img.alt = ""; img.draggable = false; kartu.append(img);
        const teks = elemen("div", "s-teks");
        teks.append(elemen("b", "", d.tahun), elemen("strong", "", d.judul), elemen("span", "", d.oleh), elemen("small", "", d.bidang));
        tempatKartu.append(kartu); tempatTeks.append(teks); isi.push({ d, i, kartu, teks, img, ada: false });
      });
    }
    let p = 0;
    for (const k of isi) { k.w = lebar(k.d); k.p = p; p += k.w + celah; k.kartu.style.width = k.teks.style.width = k.w + "px";
      k.teks.style.paddingLeft = W < 700 ? Math.max(4, (k.w - W * 0.42) * 0.65) + "px" : ""; }   // di ponsel, teks muncul utuh sebelum keluar layar
    periode = p;
  }

  function posisi(k) { return mod(off + k.p + terlebar, periode) - terlebar; }
  function sekarang() {                                   // kartu di garis, atau yang berikutnya
    let a = null, j = Infinity;
    for (const k of isi) { const x = posisi(k), d = x > Lx ? x - Lx : x + k.w < Lx ? Infinity : 0; if (d < j) { j = d; a = k; } }
    return a;
  }

  /* ---------- Satu bingkai ---------- */
  function bingkai(now) {
    requestAnimationFrame(bingkai);
    if (!tampil || document.hidden || !n) { terakhir = now; return; }
    const dt = Math.min(0.05, (now - terakhir) / 1000 || 0), t = now / 1000; terakhir = now;

    pelan += (diAtas - pelan) * (1 - Math.exp(-dt * 4));
    if (seret) { /* posisi diatur jari atau kursor */ }
    else if (tujuan !== null) {
      const s = tujuan - off; laju = s * 6; off += s * (1 - Math.exp(-dt * 6)); if (Math.abs(s) < 0.5) { off = tujuan; tujuan = null; laju = 0; }
    } else {
      const s = jeda ? 0 : -batas(W * 0.08, 46, 120) * (1 - 0.7 * pelan);
      laju += (s - laju) * (1 - Math.exp(-dt * 2.4)); if (jeda && Math.abs(laju) < 1) laju = 0; off += laju * dt;
    }

    g.clearRect(0, 0, W, T + ATAS * 2);
    let di = null;
    for (const k of isi) {
      const x = posisi(k), lihat = x < W + 20 && x + k.w > -20;
      if (!k.ada && x < W * 2 && x + k.w > -W) { k.ada = true; k.img.src = k.d.gambar; }
      k.kartu.style.visibility = lihat && x + k.w > Lx ? "visible" : "hidden";
      k.teks.style.visibility = lihat && x < Lx ? "visible" : "hidden";
      if (!lihat) continue;
      const potong = batas(Lx - x, 0, k.w);
      k.kartu.style.transform = k.teks.style.transform = "translate3d(" + x + "px,0,0)";
      const topeng = potong > 0 ? "linear-gradient(90deg,transparent " + potong + "px,#000 " + (potong + 24) + "px)" : "none";
      k.kartu.style.webkitMaskImage = k.kartu.style.maskImage = topeng;
      k.teks.style.clipPath = "inset(0 " + (k.w - potong) + "px 0 0)";
      if (potong > 0 && potong < k.w) { di = k; partikel(k, x, potong, t, dt); }
    }

    for (let i = percik.length - 1; i >= 0; i--) {
      const f = percik[i]; f.u -= dt; if (f.u <= 0) { percik.splice(i, 1); continue; }
      f.x += (f.vx + laju * 0.6) * dt; f.y += f.vy * dt;
      g.globalAlpha = Math.min(1, f.u * 2.2); g.fillStyle = f.c; g.fillRect(f.x, f.y, f.s, f.s);
    }
    g.globalAlpha = 1;
    garis.classList.toggle("nyala", !!di);
    const s = di || sekarang(); if (s && s.i !== kini) { kini = s.i; saatGanti(kini); }
  }

  /* Tepi kartu larut: peluang tiap kotak menyala turun seiring jaraknya dari garis */
  function partikel(k, x, potong, t, dt) {
    const jauh = batas(k.w * 0.34, 70, 190), kanan = x + k.w;
    const c = g.createLinearGradient(Lx, 0, Lx + 120, 0); c.addColorStop(0, warna.kabut); c.addColorStop(1, warna.kabut0);
    g.fillStyle = c; g.fillRect(Lx, ATAS, Math.min(120, kanan - Lx), T);
    const awal = Math.floor(potong / SEL), kolom = Math.ceil(jauh / SEL), baris = Math.ceil(T / SEL), denyut = tenang ? 0 : Math.floor(t * 9);
    for (let j = 0; j <= kolom; j++) {
      const gx = awal + j, sx = x + gx * SEL, d = sx - Lx; if (d < -1 || sx > kanan) continue;
      const p = Math.pow(Math.max(0, 1 - d / jauh), 1.8) * 0.9;
      for (let r = -5; r < baris + 5; r++) {
        const luar = r < 0 ? -r : r >= baris ? r - baris + 1 : 0, pr = luar ? p * 0.18 * (1 - luar / 6) : p;
        if (acak(gx, r, k.i) > pr || (!tenang && acak(gx, r, denyut + 97) < 0.22)) continue;
        const h = acak(r, gx, k.i + 31), s = 1.1 + h * 1.7;
        g.fillStyle = warna[d < 10 ? 4 + Math.floor(h * 3) : Math.floor(h * h * 7)];
        g.fillRect(sx + (h - 0.5) * 1.6, ATAS + r * SEL + (h - 0.5) * 1.6, s, s);
      }
    }
    if (!tenang && Math.abs(laju) > 4 && percik.length < 260) for (let m = dt * 130; m > 0; m--) if (Math.random() < m) percik.push({
      x: Lx + Math.random() * 30, y: ATAS - 10 + Math.random() * (T + 20), vx: Math.random() * 70 - 30, vy: Math.random() * 50 - 25,
      s: 0.8 + Math.random() * 1.8, u: 0.3 + Math.random() * 0.8, c: warna[Math.floor(Math.random() * 7)] });
  }

  /* ---------- Warna mengikuti pilihan pengunjung ---------- */
  function aturWarna() {
    const a = (getComputedStyle(garis).color.match(/[\d.]+/g) || [90, 22, 216]).slice(0, 3).map(Number), kuning = [255, 210, 31], putih = [255, 255, 255];
    const campur = (p, q, s) => "rgb(" + p.map((v, i) => Math.round(v + (q[i] - v) * s)).join(",") + ")";
    warna = [campur(a, putih, 0), campur(a, putih, 0.12), campur(a, putih, 0.3), campur(a, putih, 0.5), campur(kuning, putih, 0), campur(kuning, putih, 0.3), campur(a, putih, 0.75)];
    warna.kabut = "rgba(" + a.map(Math.round) + ",.38)"; warna.kabut0 = "rgba(" + a.map(Math.round) + ",0)";
  }

  /* ---------- Masukan ---------- */
  jalur.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") diAtas = 1; });
  jalur.addEventListener("pointerleave", () => { diAtas = 0; });
  jalur.addEventListener("pointerdown", (e) => {
    if (e.button) return; jalur.setPointerCapture(e.pointerId); seret = { x: e.clientX, t: performance.now(), jarak: 0 }; laju = 0; tujuan = null; jalur.classList.add("seret");
  });
  jalur.addEventListener("pointermove", (e) => {
    if (!seret) return; const kini = performance.now(), dx = e.clientX - seret.x;
    off += dx; seret.jarak += Math.abs(dx); laju = (dx / Math.max(8, kini - seret.t)) * 800 + laju * 0.2; seret.x = e.clientX; seret.t = kini;
  });
  function lepas(e) {
    if (!seret) return; const klik = seret.jarak < 6 && e.type === "pointerup"; if (performance.now() - seret.t > 90) laju = 0; seret = null; jalur.classList.remove("seret");
    if (!klik) return;
    const mx = e.clientX - jalur.getBoundingClientRect().left, k = isi.find((k) => { const x = posisi(k); return mx >= x && mx <= x + k.w; });
    if (k) { laju = 0; saatBuka(k.d.id); }
  }
  jalur.addEventListener("pointerup", lepas); jalur.addEventListener("pointercancel", lepas);
  jalur.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); tujuan = null; off -= e.deltaX; } }, { passive: false });

  function lompat(arah) {                                 // taruh kartu berikutnya tepat di garis
    const a = sekarang(); if (!a) return;
    const x = posisi(a), tengah = Lx - a.w / 2, sudah = Math.abs(x - tengah) < 4;
    let k = a;
    if (sudah || (arah > 0 ? x < tengah : x > tengah)) k = isi[mod(isi.indexOf(a) + arah, isi.length)];
    let s = Lx - k.w / 2 - posisi(k); if (arah > 0 && s > 1) s -= periode; if (arah < 0 && s < -1) s += periode;
    tujuan = off + s;
  }
  jalur.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); lompat(e.key === "ArrowRight" ? 1 : -1); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const k = sekarang(); if (k) saatBuka(k.d.id); }
  });

  window.PEMINDAI = {
    /* data: [{id, gambar, rasio, tahun, judul, oleh, bidang}] */
    isi(data, dariAwal) {
      daftar = data; n = data.length; isi = []; kini = -1; susun();
      if (dariAwal) { laju = 0; tujuan = null; percik = []; off = Lx - isi[0].w * 0.35; }
    },
    lompat, aturWarna,
    jeda(b) { jeda = b; }, get dijeda() { return jeda; },
    pasang(buka, ganti) { saatBuka = buka; saatGanti = ganti; }
  };
  aturWarna();
  new ResizeObserver(() => { if (n) susun(); }).observe(jalur);
  new IntersectionObserver((e) => { tampil = e[0].isIntersecting; }).observe(jalur);
  requestAnimationFrame(bingkai);
})();

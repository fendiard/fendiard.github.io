/* Menampilkan isi dari content.js, mengganti bahasa, warna, dan mode,
   serta mengatur semua bagian interaktif selain lapangan robot. */
(function () {
  "use strict";

  const D = window.SITE, akar = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const simpan = (k, v) => { try { localStorage.setItem("fendiard-" + k, v); } catch (e) {} };
  const baca = (k) => { try { return localStorage.getItem("fendiard-" + k); } catch (e) { return null; } };
  const lebarPonsel = matchMedia("(max-width: 700px)");

  /* Bahasa awal: ?lang=en atau ?lang=id, lalu pilihan terakhir, lalu bahasa dan zona waktu pengunjung */
  function bahasaAwal() {
    const p = new URLSearchParams(location.search).get("lang");
    if (p === "id" || p === "en") return p;
    const s = baca("bahasa"); if (s === "id" || s === "en") return s;
    let zona = ""; try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    const lokal = (navigator.languages || [navigator.language || ""]).some((l) => /^(id|in|ms|jv|su)\b/i.test(l));
    return lokal || /Asia\/(Jakarta|Makassar|Jayapura|Pontianak)/.test(zona) ? "id" : "en";
  }

  let b = bahasaAwal();
  let ruteKe = D.perjalanan.length - 1, kelompok = "semua", pin = null;
  let bidang = "semua", mitra = null, aktif = D.proyek[0].id, terbuka = null;
  let bidangS = "semua", aktifS = D.sertifikat[0].id, terbukaS = null, mulai = false;

  const T = (k) => D.teks[b][k] || k;
  const L = (o) => (typeof o === "string" ? o : (o && o[b]) || "");
  const cari = (id) => D.proyek.find((p) => p.id === id);
  const gambar = (id) => "images/proyek/" + id + ".webp";

  /* Membuat elemen: el("button", {class:"x"}, "isi", anak...) */
  function el(tag, atr, ...anak) {
    const e = document.createElement(tag);
    for (const k in atr || {}) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), atr[k]);
      else if (atr[k] !== null && atr[k] !== undefined && atr[k] !== false) e.setAttribute(k, atr[k]);
    }
    e.append(...anak.flat().filter((a) => a !== null && a !== undefined));
    return e;
  }

  /* ---------- Bahasa ---------- */
  function terapkanBahasa() {
    akar.lang = b;
    document.title = T("judul_tab");
    $$("[data-t]").forEach((e) => { e.textContent = T(e.dataset.t); });
    $$("[data-t-label]").forEach((e) => e.setAttribute("aria-label", T(e.dataset.tLabel)));
    $$("[data-t-ph]").forEach((e) => { e.placeholder = T(e.dataset.tPh); });
    $$("[data-t-alt]").forEach((e) => { e.alt = T(e.dataset.tAlt); });
    $$("[data-bahasa]").forEach((e) => e.setAttribute("aria-pressed", e.dataset.bahasa === b));
    window.LAPANGAN.teksGol = T("gol_seru");
    gambarRute(); gambarKelompok(); gambarPin(); gambarSaring(); gambarGaleri(); gambarMitra(); gambarPrestasi(); gambarSaringS(); gambarPemindai(!mulai); mulai = true; gambarSertifikat(); gambarKontak(); gambarUmur();
    if (terbuka) isiDetail();
    if (terbukaS) isiLembar();
  }
  $$("[data-bahasa]").forEach((e) => e.addEventListener("click", () => { b = e.dataset.bahasa; simpan("bahasa", b); terapkanBahasa(); }));

  /* ---------- Warna dan mode ---------- */
  const WARNA = ["ungu", "biru", "hijau", "merah"];
  function terapkanWarna(w) {
    akar.dataset.warna = w;
    $$(".warna button").forEach((e) => e.setAttribute("aria-pressed", e.dataset.warna === w));
    window.LAPANGAN.perbaruiWarna(); window.PEMINDAI.aturWarna();
    $("meta[name=theme-color]").content = getComputedStyle(akar).getPropertyValue("--lapangan").trim();
  }
  $$(".warna button").forEach((e) => e.addEventListener("click", () => { terapkanWarna(e.dataset.warna); simpan("warna", e.dataset.warna); }));
  terapkanWarna(WARNA.includes(baca("warna")) ? baca("warna") : "ungu");

  const sistemGelap = matchMedia("(prefers-color-scheme: dark)");
  const gelap = () => (akar.dataset.theme ? akar.dataset.theme === "dark" : sistemGelap.matches);
  const tandaiGelap = () => { akar.toggleAttribute("data-gelap", gelap()); window.PEMINDAI.aturWarna(); };
  if (/^(dark|light)$/.test(baca("tema") || "")) akar.dataset.theme = baca("tema");
  tandaiGelap();
  sistemGelap.addEventListener("change", tandaiGelap);
  new MutationObserver(tandaiGelap).observe(akar, { attributes: true, attributeFilter: ["data-theme"] });
  $("#tema").addEventListener("click", () => { akar.dataset.theme = gelap() ? "light" : "dark"; simpan("tema", akar.dataset.theme); });

  /* ---------- Bilah atas ---------- */
  const atas = $("#atas"), bukaMenu = $("#buka-menu");
  function menu(buka) { atas.classList.toggle("terbuka", buka); bukaMenu.setAttribute("aria-expanded", buka); }
  bukaMenu.addEventListener("click", () => menu(!atas.classList.contains("terbuka")));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => menu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
  document.addEventListener("click", (e) => { if (!atas.contains(e.target)) menu(false); });
  new IntersectionObserver((e) => atas.classList.toggle("padat", !e[0].isIntersecting), { rootMargin: "-64px 0px 0px" }).observe($("#beranda"));
  const pengamat = new IntersectionObserver((daftar) => daftar.forEach((e) => {
    const a = $('#menu a[href="#' + e.target.id + '"]');
    if (a) a.setAttribute("aria-current", e.isIntersecting);
  }), { rootMargin: "-45% 0px -54%" });
  $$("main > section").forEach((s) => pengamat.observe(s));

  /* ---------- Umur ---------- */
  function gambarUmur() {
    const lahir = D.lahir ? new Date(D.lahir) : null, kotak = $("#umur");
    kotak.hidden = !lahir || isNaN(lahir); if (kotak.hidden) return;
    const kini = new Date(); let thn = kini.getFullYear() - lahir.getFullYear();
    const ultah = (n) => { const d = new Date(lahir); d.setFullYear(lahir.getFullYear() + n); return d; };
    if (ultah(thn) > kini) thn--;
    let s = Math.floor((kini - ultah(thn)) / 1000);
    const bagi = (n) => { const h = Math.floor(s / n); s -= h * n; return h; };
    const isi = [[thn, "thn"], [bagi(86400), "hari"], [bagi(3600), "jam"], [bagi(60), "mnt"], [s, "dtk"]];
    $("p", kotak).textContent = isi.map(([n, k]) => n + "\u00a0" + T(k)).join(" ");
  }
  setInterval(() => { if (!document.hidden) gambarUmur(); }, 1000);

  /* ---------- Perjalanan ---------- */
  function gambarRute() {
    const rute = $("#rute"); rute.style.setProperty("--ke", ruteKe);
    rute.replaceChildren(...D.perjalanan.map((p, i) => el("button", {
      type: "button", role: "tab", id: "rute-" + i, "aria-controls": "rute-isi", "aria-selected": i === ruteKe ? "true" : "false",
      tabindex: i === ruteKe ? 0 : -1, class: i < ruteKe ? "lewat" : null, "aria-label": L(p.tahun) + ", " + L(p.tempat), onclick: () => pilihRute(i)
    }, el("span", null, el("img", { src: p.logo, alt: "", width: 1240, height: 1196 })), L(p.tahun))));
    const p = D.perjalanan[ruteKe], isi = $("#rute-isi"); isi.setAttribute("aria-labelledby", "rute-" + ruteKe);
    isi.replaceChildren(el("div", null, el("h3", null, L(p.peran)), el("p", null, L(p.tempat))),
      L(p.detail).length ? el("ul", null, L(p.detail).map((d) => el("li", null, d))) : "");
  }
  function pilihRute(i) { ruteKe = (i + D.perjalanan.length) % D.perjalanan.length; gambarRute(); $("#rute-" + ruteKe).focus({ preventScroll: true }); }
  $("#rute").addEventListener("keydown", (e) => {
    const n = { ArrowRight: ruteKe + 1, ArrowLeft: ruteKe - 1, Home: 0, End: D.perjalanan.length - 1 }[e.key];
    if (n !== undefined) { e.preventDefault(); pilihRute(n); }
  });

  /* ---------- Keahlian ---------- */
  function gambarKelompok() {
    $("#kelompok").replaceChildren(...[{ id: "semua", nama: T("semua") }, ...D.keahlian].map((k) =>
      el("button", { type: "button", "aria-pressed": kelompok === k.id ? "true" : "false", "data-id": k.id, onclick: () => { kelompok = k.id; pin = null; gambarKelompok(); gambarPin(); $('#kelompok [data-id="' + k.id + '"]').focus(); } }, L(k.nama))));
  }
  function gambarPin() {
    for (const sisi of ["kiri", "kanan"]) {
      $("#pin-" + sisi).replaceChildren(...D.keahlian.filter((k) => k.sisi === sisi).map((k) => el("div", null, k.isi.map((s) =>
        el("button", {
          type: "button", "data-pin": s.nama, "aria-pressed": pin === s.nama ? "true" : "false", class: kelompok !== "semua" && kelompok !== k.id ? "redup" : null,
          "aria-label": s.nama + ", " + T(s.tingkat === 2 ? "mahir" : "dasar"),
          onclick: () => pilihPin(k, s), onpointerenter: (e) => { if (e.pointerType === "mouse") isiBadan(k, s); }, onpointerleave: (e) => { if (e.pointerType === "mouse") isiBadan(); }
        }, s.nama, el("span", { class: "kaki" + (s.tingkat === 2 ? " penuh" : "") }))))));
    }
    isiBadan();
  }
  function pilihPin(k, s) {
    pin = pin === s.nama ? null : s.nama;
    if (kelompok !== "semua" && kelompok !== k.id) kelompok = "semua";
    gambarKelompok(); gambarPin(); $$("[data-pin]").find((e) => e.dataset.pin === s.nama).focus({ preventScroll: true });
  }
  function isiBadan(k, s) {
    if (!s && pin) { k = D.keahlian.find((x) => x.isi.some((y) => y.nama === pin)); s = k.isi.find((y) => y.nama === pin); }
    const badan = $("#badan");
    if (s) {
      const pakai = (s.proyek || []).map(cari).filter(Boolean);
      badan.replaceChildren(el("p", null, L(k.nama)), el("h3", null, s.nama), el("p", { class: "tkt" }, T(s.tingkat === 2 ? "mahir" : "dasar")),
        pakai.length ? el("div", null, el("p", null, T("dipakai")), el("ul", null, pakai.map((p) => el("li", null, el("button", { type: "button", "data-proyek": p.id }, L(p.judul)))))) : "");
    } else if (kelompok !== "semua") {
      const g = D.keahlian.find((x) => x.id === kelompok);
      badan.replaceChildren(el("h3", null, L(g.nama)), ...g.isi.map((x) => el("p", null, x.nama + ", " + T(x.tingkat === 2 ? "mahir" : "dasar").toLowerCase())));
    } else badan.replaceChildren(el("h3", null, "Fendi Ardana Riadi"), el("p", null, T("chip_awal")));
  }

  /* ---------- Proyek ---------- */
  const tersaring = () => D.proyek.filter((p) => (mitra ? p.mitra === mitra : bidang === "semua" || p.bidang.includes(bidang)));
  function gambarSaring() {
    const tombol = [{ id: "semua", nama: T("semua") }, ...D.bidang].map((k) =>
      el("button", { type: "button", "data-id": k.id, "aria-pressed": !mitra && bidang === k.id ? "true" : "false", onclick: () => { saring(k.id, null); $('#saring [data-id="' + k.id + '"]').focus({ preventScroll: true }); } }, L(k.nama)));
    $("#saring").replaceChildren(...tombol);
  }
  function saring(bd, mt) {
    bidang = bd; mitra = mt;
    const d = tersaring(); if (!d.some((p) => p.id === aktif)) aktif = d[0].id;
    gambarSaring(); gambarGaleri(); gambarMitra(); $("#galeri").scrollLeft = 0;
  }
  function gambarGaleri() {
    $("#galeri").replaceChildren(...tersaring().map((p) => el("button", {
      type: "button", "data-id": p.id, class: p.id === aktif ? "aktif" : null, "aria-label": L(p.judul),
      onpointerenter: (e) => { if (e.pointerType === "mouse") sorot(p.id); }, onfocus: () => sorot(p.id), onclick: () => bukaDetail(p.id)
    }, el("img", { src: gambar(p.id), alt: "", width: 686, height: 1423, loading: "lazy", draggable: "false" }), el("span", null, L(p.judul)))));
    const n = tersaring().length;
    $("#pameran").classList.toggle("sedikit", n < 4); $("#pameran").style.setProperty("--n", n);
    isiKeterangan();
  }
  function sorot(id) {
    if (aktif === id) return; aktif = id;
    $$("#galeri button").forEach((e) => e.classList.toggle("aktif", e.dataset.id === id)); isiKeterangan();
  }
  function isiKeterangan() {
    const p = cari(aktif);
    $("#keterangan").replaceChildren(el("h3", null, L(p.judul)), el("p", null, L(p.ringkas)), el("button", { type: "button", class: "tombol kecil", "data-proyek": p.id }, T("detail")));
  }
  $("#galeri").addEventListener("keydown", (e) => {
    const arah = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!arah) return;
    const t = $$("#galeri button"), i = t.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); t[(i + arah + t.length) % t.length].focus();
  });
  function gambarMitra() {
    $("#mitra").replaceChildren(...D.mitra.map((m) => {
      const n = D.proyek.filter((p) => p.mitra === m.mitra).length;
      const isi = [el("img", { src: m.logo, alt: "", width: 1240, height: 1196, loading: "lazy" }), el("b", null, m.nama)];
      if (!n) return el("div", null, isi, el("span", null, L(m.ket)));
      const pilih = mitra === m.mitra, jumlah = b === "en" && n === 1 ? "1 project" : T("n_proyek").replace("{n}", n);
      return el("button", { type: "button", "data-mitra": m.mitra, "aria-pressed": pilih ? "true" : "false", onclick: () => {
        saring("semua", pilih ? null : m.mitra);
        $('[data-mitra="' + m.mitra + '"]').focus({ preventScroll: true });
        if (!pilih) $("#saring").scrollIntoView({ block: "start" });
      } }, isi, el("span", null, pilih ? T("hapus_mitra") : jumlah));
    }));
  }

  /* ---------- Detail proyek ---------- */
  const detail = $("#detail");
  function isiDetail() {
    const p = cari(terbuka), img = $("#d-img");
    img.src = gambar(p.id); img.alt = L(p.judul); $("#d-gambar").scrollTop = 0; $("#d-gambar").setAttribute("aria-label", L(p.judul));
    $("#d-judul").textContent = L(p.judul); $("#d-ringkas").textContent = L(p.ringkas);
    $("#d-mitra").textContent = p.mitra; $("#d-alat").textContent = p.alat.join(", ");
  }
  function bukaDetail(id) {
    terbuka = id; if (tersaring().some((p) => p.id === id)) sorot(id);
    isiDetail(); if (!detail.open) detail.showModal(); detail.scrollTop = 0;
  }
  function geser(n) {
    let d = tersaring(); if (!d.some((p) => p.id === terbuka) || d.length < 2) d = D.proyek;
    bukaDetail(d[(d.findIndex((p) => p.id === terbuka) + n + d.length) % d.length].id);
  }
  $("#d-tutup").addEventListener("click", () => detail.close());
  $("#d-sebelum").addEventListener("click", () => geser(-1));
  $("#d-sesudah").addEventListener("click", () => geser(1));
  detail.addEventListener("click", (e) => { if (e.target === detail) detail.close(); });
  detail.addEventListener("close", () => { terbuka = null; });
  detail.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") geser(1); if (e.key === "ArrowLeft") geser(-1); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-proyek]"); if (t) bukaDetail(t.dataset.proyek); });

  /* ---------- Prestasi ---------- */
  function gambarPrestasi() {
    $("#daftar-prestasi").replaceChildren(...D.prestasi.map((t) => el("article", { class: t.utama ? "puncak" : null }, el("h3", null, t.tahun),
      el("ul", null, t.isi.map((x) => el("li", null, el("b", null, L(x.hasil)), el("p", null, L(x.ket)),
        x.sertifikat ? el("button", { type: "button", "data-sertifikat": x.sertifikat }, T("ke_sertifikat")) : null,
        x.proyek ? el("button", { type: "button", "data-proyek": x.proyek }, T("ke_proyek")) : null)),
      t.utama ? el("li", null, el("a", { class: "tombol utama", href: "#beranda", onclick: () => window.LAPANGAN.fokus() }, T("ke_robot"))) : null))));
  }

  /* ---------- Sertifikat ---------- */
  const gambarS = (id) => "images/sertifikat/" + id + ".webp";
  const cariS = (id) => D.sertifikat.find((s) => s.id === id);
  const tersaringS = () => D.sertifikat.filter((s) => bidangS === "semua" || s.bidang === bidangS);
  function gambarSaringS() {
    $("#saring-s").replaceChildren(...[{ id: "semua", nama: T("semua") }, ...D.bidang_sertifikat].map((k) =>
      el("button", { type: "button", "data-id": k.id, "aria-pressed": bidangS === k.id ? "true" : "false", onclick: () => {
        bidangS = k.id; aktifS = tersaringS()[0].id; gambarSaringS(); gambarPemindai(true); gambarSertifikat(); $("#s-daftar").scrollTop = 0;
        $('#saring-s [data-id="' + k.id + '"]').focus({ preventScroll: true });
      } }, L(k.nama))));
  }
  /* Isi pemindai. dariAwal = kembali ke sertifikat pertama */
  function gambarPemindai(dariAwal) {
    const d = tersaringS();
    window.PEMINDAI.isi(d.map((s) => ({ id: s.id, gambar: gambarS(s.id), rasio: s.rasio, tahun: s.tahun, judul: L(s.judul), oleh: L(s.oleh), bidang: L(D.bidang_sertifikat.find((k) => k.id === s.bidang).nama) })), dariAwal);
    $("#s-dari").textContent = T("dari_n").replace("{n}", d.length); tandaiJeda();
    $("#s-buka").textContent = T($("#berkas").hidden ? "buka_daftar" : "tutup_daftar");
  }
  function tandaiJeda() { $("#s-jeda").textContent = T(window.PEMINDAI.dijeda ? "putar" : "jeda"); }
  window.PEMINDAI.pasang((id) => bukaLembar(id), (i) => { $("#s-ke").textContent = i + 1; });
  $("#s-jeda").addEventListener("click", () => { window.PEMINDAI.jeda(!window.PEMINDAI.dijeda); tandaiJeda(); });
  $("#s-mundur").addEventListener("click", () => window.PEMINDAI.lompat(-1));
  $("#s-maju").addEventListener("click", () => window.PEMINDAI.lompat(1));
  $("#s-buka").addEventListener("click", (e) => {
    const b = $("#berkas"); b.hidden = !b.hidden; e.currentTarget.setAttribute("aria-expanded", !b.hidden);
    e.currentTarget.textContent = T(b.hidden ? "buka_daftar" : "tutup_daftar"); if (!b.hidden) gambarSertifikat();
  });
  function gambarSertifikat() {
    if ($("#berkas").hidden) return;
    const posisi = $("#s-daftar").scrollTop;
    $("#s-daftar").replaceChildren(...tersaringS().map((s) => el("button", {
      type: "button", "data-id": s.id, "aria-pressed": s.id === aktifS ? "true" : "false", onclick: () => { sorotS(s.id); if (lebarPonsel.matches) bukaLembar(s.id); }
    }, el("img", { src: gambarS(s.id), alt: "", loading: "lazy", width: 84, height: 84 }), el("b", null, s.tahun), el("span", null, L(s.judul)), el("small", null, L(s.oleh)))));
    $("#s-daftar").scrollTop = posisi;
    isiLihat();
  }
  function isiLihat() { if (lebarPonsel.matches) return; const s = cariS(aktifS); $("#s-img").src = gambarS(s.id); $("#s-img").alt = L(s.judul); }
  function sorotS(id) { aktifS = id; $$("#s-daftar button").forEach((e) => e.setAttribute("aria-pressed", e.dataset.id === id)); isiLihat(); }
  $("#s-daftar").addEventListener("keydown", (e) => {
    const n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!n) return;
    const t = $$("#s-daftar button"), i = t.indexOf(document.activeElement) + n; if (!t[i]) return;
    e.preventDefault(); t[i].focus(); sorotS(t[i].dataset.id);
  });
  const lembar = $("#lembar");
  function isiLembar() {
    const s = cariS(terbukaS); $("#l-img").src = gambarS(s.id); $("#l-img").alt = L(s.judul);
    $("#l-judul").textContent = L(s.judul); $("#l-oleh").textContent = L(s.oleh) + ", " + s.tahun;
  }
  function bukaLembar(id) { terbukaS = id; isiLembar(); if (!lembar.open) lembar.showModal(); }
  function geserS(n) {
    let d = tersaringS(); if (!d.some((s) => s.id === terbukaS)) d = D.sertifikat;
    bukaLembar(d[(d.findIndex((s) => s.id === terbukaS) + n + d.length) % d.length].id);
    if (tersaringS().some((s) => s.id === terbukaS)) sorotS(terbukaS);
  }
  $("#s-lihat").addEventListener("click", () => bukaLembar(aktifS));
  $("#l-tutup").addEventListener("click", () => lembar.close());
  $("#l-sebelum").addEventListener("click", () => geserS(-1));
  $("#l-sesudah").addEventListener("click", () => geserS(1));
  lembar.addEventListener("click", (e) => { if (e.target === lembar) lembar.close(); });
  lembar.addEventListener("close", () => { terbukaS = null; });
  lembar.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") geserS(1); if (e.key === "ArrowLeft") geserS(-1); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-sertifikat]"); if (t) bukaLembar(t.dataset.sertifikat); });

  /* ---------- Kontak ---------- */
  const nama = $("#f-nama"), pesan = $("#f-pesan"), status = $("#status");
  nama.value = baca("nama") || ""; pesan.value = baca("pesan") || "";
  function alamat(jenis) {
    const s = T("dari") + " " + nama.value.trim(), p = pesan.value.trim(), k = D.kontak, u = encodeURIComponent;
    if (jenis === "email") return "mailto:" + k.email + "?subject=" + u(s) + "&body=" + u(p);
    if (jenis === "wa") return "https://wa.me/" + k.whatsapp.replace(/\D/g, "") + "?text=" + u(s + "\n\n" + p);
    return "https://github.com/" + k.github_repo + "/issues/new?title=" + u(s) + "&body=" + u(p);
  }
  function lengkap() {
    if (nama.value.trim() && pesan.value.trim()) return true;
    status.textContent = T("isi_dulu"); (nama.value.trim() ? pesan : nama).focus(); return false;
  }
  function gambarKontak() {
    const k = D.kontak, jenis = [k.email && "email", k.whatsapp && "wa"].filter(Boolean); if (!jenis.length) jenis.push("gh");
    $("#kirim").replaceChildren(...jenis.map((j, i) => el("a", { class: "tombol" + (i ? "" : " utama"), href: alamat(j), "data-jenis": j, target: j === "email" ? null : "_blank", rel: "noopener",
      onclick: (e) => { if (!lengkap()) e.preventDefault(); else { e.currentTarget.href = alamat(j); status.textContent = ""; } } }, T("kirim_" + j))),
      el("button", { type: "button", class: "tombol", onclick: async () => {
        if (!lengkap()) return;
        try { await navigator.clipboard.writeText(pesan.value.trim() + "\n\n" + nama.value.trim()); status.textContent = T("tersalin"); } catch (e) { status.textContent = T("gagal_salin"); }
      } }, T("salin")));
    $("#catatan").textContent = jenis[0] === "gh" ? T("catatan_gh") : jenis[0] === "email" ? T("catatan_email") : "";
    status.textContent = "";
    $("#tautan").replaceChildren(...D.tautan.filter((t) => t.url).map((t) => el("li", null, el("a", { href: t.url, target: "_blank", rel: "noopener" }, t.nama))));
  }
  [nama, pesan].forEach((f) => f.addEventListener("input", () => {
    simpan(f.name, f.value); status.textContent = ""; $$("#kirim a").forEach((a) => { a.href = alamat(a.dataset.jenis); });
  }));
  $("#form").addEventListener("submit", (e) => { e.preventDefault(); $("#kirim a").click(); });

  lebarPonsel.addEventListener("change", () => { gambarGaleri(); gambarSertifikat(); });
  terapkanBahasa();
})();

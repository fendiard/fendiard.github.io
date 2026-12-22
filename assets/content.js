/* =====================================================================
   ISI WEBSITE
   Semua teks, proyek, keahlian, dan tautan ada di file ini.
   Setiap teks punya dua versi: id (Indonesia) dan en (English).
   Ubah di sini saja, tidak perlu menyentuh file lain.
   ===================================================================== */

window.SITE = {

  /* Tanggal lahir untuk penghitung umur. Kosongkan ("") untuk menyembunyikannya. */
  lahir: "1999-08-25T00:00:00+07:00",

  /* ---------- KONTAK ----------
     Isi email dan/atau whatsapp supaya form pesan mengirim ke sana.
     Selama keduanya kosong, pesan dibuka sebagai issue publik di GitHub. */
  kontak: {
    email: "",            // contoh: "nama@email.com"
    whatsapp: "",         // contoh: "6281234567890" (awali 62, tanpa + atau spasi)
    github_repo: "fendiard/fendiard.github.io"
  },

  /* Tautan yang kosong ("") tidak ditampilkan. */
  tautan: [
    { nama: "GitHub",    url: "https://github.com/fendiard" },
    { nama: "YouTube",   url: "https://www.youtube.com/channel/UCNWRhoE4M1uB_P4CTYBh6qA" },
    { nama: "LinkedIn",  url: "" },
    { nama: "Instagram", url: "" },
    { nama: "Facebook",  url: "" }
  ],

  /* ---------- PERJALANAN ---------- */
  perjalanan: [
    {
      logo: "images/logo-smala.svg",
      tahun: { id: "2014–2017", en: "2014–2017" },
      tempat: { id: "SMAN 5 Surabaya", en: "SMAN 5 Surabaya (senior high school)" },
      peran: { id: "Siswa jurusan IPA", en: "Natural science student" },
      detail: { id: [], en: [] }
    },
    {
      logo: "images/logo-pens.svg",
      tahun: { id: "2017–2021", en: "2017–2021" },
      tempat: { id: "Politeknik Elektronika Negeri Surabaya (PENS)", en: "Electronic Engineering Polytechnic Institute of Surabaya (PENS)" },
      peran: { id: "Sarjana Terapan Teknik Elektronika", en: "Applied Bachelor of Electronic Engineering" },
      detail: {
        id: ["IPK 3,69 dari 4,00, peringkat 1 di jurusan", "Embedded engineer di tim robot sepak bola beroda, ERSOW", "Beberapa kali mendapat pendanaan Program Kreativitas Mahasiswa (PKM)"],
        en: ["GPA 3.69 of 4.00, ranked first in my major", "Embedded engineer on ERSOW, the wheeled football robot team", "Several grants from the national Student Creativity Program (PKM)"]
      }
    },
    {
      logo: "images/logo-pol.svg",
      tahun: { id: "2021–2022", en: "2021–2022" },
      tempat: { id: "Polytron", en: "Polytron" },
      peran: { id: "Hardware engineer", en: "Hardware engineer" },
      detail: { id: ["Bagian riset dan pengembangan"], en: ["Research and development"] }
    },
    {
      logo: "images/logo-ptdi.svg",
      tahun: { id: "2022", en: "2022" },
      tempat: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" },
      peran: { id: "Flight deck design system engineer", en: "Flight deck design system engineer" },
      detail: { id: ["Bagian teknologi dan desain"], en: ["Technology and design"] }
    },
    {
      logo: "images/logo-gedung.svg",
      tahun: { id: "Sekarang", en: "Now" },
      tempat: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works, Indonesia" },
      peran: { id: "Engineer bangunan gedung, fokus MEP", en: "Building engineer, focused on MEP" },
      detail: {
        id: ["Direktorat Jenderal Cipta Karya, BPBPK Jawa Timur", "Penata Kelola Bangunan Gedung dan Kawasan Permukiman Ahli Pertama"],
        en: ["Directorate General of Human Settlements, East Java regional office", "Functional officer for buildings and settlement areas"]
      }
    }
  ],

  /* ---------- KEAHLIAN ----------
     tingkat: 2 = mahir, 1 = dasar
     proyek : id proyek yang memakainya (boleh dikosongkan) */
  keahlian: [
    { id: "embedded", nama: { id: "Embedded", en: "Embedded" }, sisi: "kiri", isi: [
      { nama: "ARM STM32", tingkat: 2, proyek: ["robot-holonomik", "solar-tracker"] },
      { nama: "Arduino", tingkat: 2 },
      { nama: "ESP8266", tingkat: 2 } ] },
    { id: "3d", nama: { id: "Desain 3D", en: "3D design" }, sisi: "kiri", isi: [
      { nama: "Inventor", tingkat: 2, proyek: ["filter-air-portabel", "pembersih-sensor", "robot-hexapod"] },
      { nama: "CATIA", tingkat: 2 },
      { nama: "SolidWorks", tingkat: 2 } ] },
    { id: "wiring", nama: { id: "Diagram kelistrikan", en: "Wiring diagrams" }, sisi: "kiri", isi: [
      { nama: "Eagle", tingkat: 2 },
      { nama: "Proteus", tingkat: 2 },
      { nama: "Altium", tingkat: 1 } ] },
    { id: "program", nama: { id: "Pemrograman", en: "Programming" }, sisi: "kanan", isi: [
      { nama: "C/C++", tingkat: 2 },
      { nama: "Python", tingkat: 1 },
      { nama: "HTML, CSS, JS", tingkat: 2 } ] },
    { id: "database", nama: { id: "Basis data", en: "Databases" }, sisi: "kanan", isi: [
      { nama: "MySQL", tingkat: 2 },
      { nama: "Firebase", tingkat: 2 } ] },
    { id: "editing", nama: { id: "Desain dan video", en: "Design and video" }, sisi: "kanan", isi: [
      { nama: "Photoshop", tingkat: 2 },
      { nama: "Premiere", tingkat: 2 },
      { nama: "Illustrator", tingkat: 1 } ] }
  ],

  /* ---------- PROYEK ----------
     Gambar: images/proyek/<id>.webp, ukuran 686 x 1423 piksel */
  bidang: [
    { id: "robot",  nama: { id: "Robotika", en: "Robotics" } },
    { id: "air",    nama: { id: "Air", en: "Water" } },
    { id: "energi", nama: { id: "Energi", en: "Energy" } },
    { id: "kamera", nama: { id: "Deteksi kamera", en: "Camera detection" } },
    { id: "sehat",  nama: { id: "Kesehatan", en: "Health" } }
  ],

  proyek: [
    { id: "robot-holonomik", bidang: ["robot", "kamera"], mitra: "PENS",
      judul: { id: "Robot holonomik yang menghindari rintangan dengan stereo vision", en: "Holonomic robot that avoids obstacles with stereo vision" },
      ringkas: { id: "Robot tiga roda omni yang bisa bergerak ke segala arah tanpa memutar badan. Rintangan di depannya dikenali lewat stereo vision, lalu robot mencari jalan memutar.", en: "A robot on three omni wheels that can move in any direction without turning its body. It recognises obstacles ahead through stereo vision and steers around them." },
      alat: ["STM32F407", "Raspberry Pi", "Kinect", "Omni wheel"] },
    { id: "solar-tracker", bidang: ["energi"], mitra: "Telkom University",
      judul: { id: "Pelacak matahari otomatis dua sumbu", en: "Automatic two-axis solar tracker" },
      ringkas: { id: "Panel surya yang bergerak di dua sumbu mengikuti arah matahari. Sensor cahaya membaca arah datangnya sinar, lalu mikrokontroler menggerakkan panelnya.", en: "A solar panel that moves on two axes to follow the sun. Light sensors read where the light comes from and a microcontroller moves the panel." },
      alat: ["STM32 Nucleo", "LDR", "Solar charge controller", "Inverter"] },
    { id: "aplikasi-filter-air", bidang: ["air"], mitra: "PDAM Surya Sembada",
      judul: { id: "Kendali dan pencatat data pengolahan air lewat Android", en: "Water treatment controller and data logger on Android" },
      ringkas: { id: "Aplikasi untuk menyalakan blower dan backwash filter air dari ponsel. Jam dan durasi kerjanya ikut tercatat.", en: "An app for running the water filter blowers and backwash from a phone. It also logs when and how long each one runs." },
      alat: ["Android", "Data logger"] },
    { id: "transfer-switch", bidang: ["energi"], mitra: "PLN",
      judul: { id: "Transfer switch otomatis 3 fasa dengan pencatat data", en: "Three-phase automatic transfer switch with data logger" },
      ringkas: { id: "Perangkat yang memindahkan sumber listrik 3 fasa secara otomatis. Tegangan, arus, daya, dan faktor dayanya tampil di layar.", en: "A device that switches between three-phase power sources automatically. Voltage, current, power and power factor show on its display." },
      alat: ["LCD", "Data logger"] },
    { id: "filter-air-portabel", bidang: ["air", "energi"], mitra: "ITS",
      judul: { id: "Filter air portabel bertenaga surya", en: "Portable solar-powered water filter" },
      ringkas: { id: "Penyaring air yang mudah dibawa dan mendapat listrik dari panel surya. Rangkanya dirancang dalam 3D sebelum dirakit.", en: "A water filter that is easy to carry and runs on a solar panel. The frame was designed in 3D before assembly." },
      alat: ["Autodesk Inventor", "Panel surya"] },
    { id: "pembersih-sensor", bidang: ["air"], mitra: "PDAM Surya Sembada",
      judul: { id: "Pembersih sensor air otomatis", en: "Automatic water sensor cleaner" },
      ringkas: { id: "Alat yang membersihkan sensor air secara otomatis. Mekaniknya dirancang dalam 3D, lalu dirakit bersama PCB dan panel kontrolnya.", en: "A machine that cleans water sensors automatically. The mechanism was designed in 3D, then assembled with its PCB and control panel." },
      alat: ["Autodesk Inventor", "PCB", "Solenoid"] },
    { id: "robot-bipedal", bidang: ["robot"], mitra: "Techtronic",
      judul: { id: "Robot berkaki dua dengan 10 servo", en: "Two-legged robot with 10 servos" },
      ringkas: { id: "Robot bipedal dengan 10 servo sebagai sendi kakinya.", en: "A bipedal robot with 10 servos working as its leg joints." },
      alat: ["Servo"] },
    { id: "robot-hexapod", bidang: ["robot"], mitra: "Techtronic",
      judul: { id: "Perangkat keras dan mekanik robot berkaki enam", en: "Hardware and mechanics for a six-legged robot" },
      ringkas: { id: "Rangka dan perangkat keras robot hexapod, dari gambar 3D sampai unit yang terakit.", en: "The frame and hardware of a hexapod robot, from 3D drawing to assembled unit." },
      alat: ["Autodesk Inventor", "Servo"] },
    { id: "gerbang-masker", bidang: ["kamera", "sehat"], mitra: "PENS",
      judul: { id: "AuGate, gerbang otomatis pendeteksi masker", en: "AuGate, an automatic mask detection gate" },
      ringkas: { id: "Dibuat untuk Gemastik. Kamera memeriksa apakah seseorang memakai masker. Kalau ya, gerbang terbuka. Kalau tidak, pengeras suara mengingatkannya.", en: "Built for Gemastik, a national student ICT competition. A camera checks whether someone is wearing a mask. If so the gate opens, and if not a speaker reminds them." },
      alat: ["Raspberry Pi", "Webcam", "Sensor inframerah"] },
    { id: "keranjang-pintar", bidang: ["robot"], mitra: "PENS",
      judul: { id: "Keranjang belanja yang mengikuti penggunanya", en: "Shopping cart that follows its user" },
      ringkas: { id: "Robot yang menarik keranjang belanja dan mengikuti penggunanya lewat sinyal Bluetooth Low Energy. Didanai PKM-KC tahun 2020.", en: "A robot that pulls a shopping cart and follows its user by Bluetooth Low Energy signal. Funded by a PKM-KC student grant in 2020." },
      alat: ["BLE HM-18", "Omni wheel"] },
    { id: "deteksi-truk", bidang: ["kamera"], mitra: "PENS",
      judul: { id: "Pendeteksi pelanggaran truk di ruas jalan tertentu", en: "Truck violation detection on restricted roads" },
      ringkas: { id: "Kamera di tepi jalan yang mengenali golongan kendaraan, sehingga truk yang melanggar bisa terdeteksi. Didanai PKM-KC tahun 2021.", en: "A roadside camera that recognises vehicle classes, so trucks breaking the rules can be detected. Funded by a PKM-KC student grant in 2021." },
      alat: ["Raspberry Pi", "Kamera"] },
    { id: "ventilator", bidang: ["sehat"], mitra: "PENS",
      judul: { id: "Ventilator mekanik yang mengikuti laju napas pasien", en: "Mechanical ventilator that follows the patient's breathing rate" },
      ringkas: { id: "Lengan mekanik yang menekan ambu bag secara otomatis. Laju napas pasien dibaca lewat modul mikrofon.", en: "A mechanical arm that squeezes an ambu bag automatically. A microphone module reads the patient's breathing rate." },
      alat: ["MAX9814", "Motor DC PG45", "BTS7960"] }
  ],

  /* Logo mitra. "mitra" harus sama dengan nama mitra di daftar proyek. */
  mitra: [
    { nama: "PDAM Surya Sembada", logo: "images/client-pdam.svg", mitra: "PDAM Surya Sembada" },
    { nama: "PLN", logo: "images/client-pln.svg", mitra: "PLN" },
    { nama: "ITS", logo: "images/client-its.svg", mitra: "ITS" },
    { nama: "PENS", logo: "images/client-pens.svg", mitra: "PENS" },
    { nama: "SMPN 19 Surabaya", logo: "images/client-smp19.svg", ket: { id: "Guru robotika, 2 tahun", en: "Robotics teacher, 2 years" } }
  ],

  /* ---------- PRESTASI ---------- */
  prestasi: [
    { tahun: "2021", isi: [
      { hasil: { id: "Pendanaan PKM-KC", en: "PKM-KC student grant" }, ket: { id: "Pendeteksi pelanggaran truk di ruas jalan tertentu", en: "Truck violation detection on restricted roads" }, proyek: "deteksi-truk" } ] },
    { tahun: "2020", isi: [
      { hasil: { id: "Pendanaan PKM-KC", en: "PKM-KC student grant" }, ket: { id: "Keranjang belanja yang mengikuti penggunanya", en: "Shopping cart that follows its user" }, proyek: "keranjang-pintar" },
      { hasil: { id: "Pendanaan PKM-KC", en: "PKM-KC student grant" }, ket: { id: "Robot asisten untuk penyandang kelumpuhan kaki, dengan kendali jarak jauh dan pengisian daya otomatis", en: "Assistant robot for people with paralysed legs, with long-distance control and automatic charging" } } ] },
    { tahun: "2019", utama: true, isi: [
      { hasil: { id: "Juara 3 nasional", en: "3rd place, national" }, ket: { id: "Kontes Robot Indonesia, robot sepak bola beroda bersama tim ERSOW", en: "Indonesian Robot Contest, wheeled football robot with team ERSOW" } },
      { hasil: { id: "Juara 2 regional IV", en: "2nd place, region IV" }, ket: { id: "Kontes Robot Indonesia, robot sepak bola beroda bersama tim ERSOW", en: "Indonesian Robot Contest, wheeled football robot with team ERSOW" } } ] },
    { tahun: "2018", isi: [
      { hasil: { id: "Peringkat 15", en: "15th place" }, ket: { id: "Business Plan Competition, 12th MX, BEM FEB Universitas Indonesia", en: "Business Plan Competition, 12th MX, Faculty of Economics and Business, Universitas Indonesia" } } ] }
  ],

  /* ---------- TEKS HALAMAN ---------- */
  teks: {
    id: {
      judul_tab: "Fendi Ardana Riadi, engineer elektronika",
      lompat: "Langsung ke isi",
      nav_tentang: "Tentang", nav_keahlian: "Keahlian", nav_proyek: "Proyek", nav_prestasi: "Prestasi", nav_kontak: "Kontak",
      menu: "Menu", tutup: "Tutup", bahasa: "Pilih bahasa", tema: "Ganti mode terang atau gelap",
      hero_isi: "Saya engineer elektronika. Dulu membuat robot sepak bola dan merancang flight deck pesawat. Sekarang saya menangani mekanikal, elektrikal, dan plumbing bangunan gedung di Kementerian Pekerjaan Umum.",
      lihat_proyek: "Lihat 12 proyek", hubungi: "Hubungi saya",
      warna: "Pilih warna favoritmu", w_ungu: "Ungu", w_biru: "Biru", w_hijau: "Hijau", w_merah: "Merah",
      petunjuk_mouse: "Gerakkan kursor di lapangan untuk mengemudikan robot, lalu klik untuk menendang.",
      petunjuk_sentuh: "Geser tuas untuk mengemudikan robot, lalu tekan Tendang.",
      lapangan: "Lapangan robot sepak bola. Tombol panah menggerakkan robot, spasi menendang bola.",
      robot_asal: "Tiga roda omni, seperti robot holonomik saya",
      gol: "Gol", gol_seru: "GOL!", roda: "Kecepatan roda (simulasi)", otomatis: "Main otomatis", tendang: "Tendang", tuas: "Tuas kemudi robot",
      foto_alt: "Fendi Ardana Riadi memakai jas, memegang laptop dan medali",
      tentang_judul: "Dari robot, ke pesawat, ke gedung",
      tentang_isi: "Benang merahnya sama: membuat perangkat keras yang bekerja di lapangan. Saya mengerjakan rangkaian, mekanik, dan programnya, dan pernah dua tahun mengajar robotika di SMPN 19 Surabaya.",
      umur: "Umur saya sekarang", thn: "tahun", hari: "hari", jam: "jam", mnt: "menit", dtk: "detik",
      perjalanan: "Perjalanan pendidikan dan kerja",
      keahlian_judul: "Pinout keahlian saya",
      keahlian_isi: "Pilih kelompok atau sentuh salah satu pin.",
      semua: "Semua", mahir: "Mahir", dasar: "Dasar", dipakai: "Dipakai di proyek", chip_awal: "17 alat dalam 6 kelompok",
      proyek_judul: "Proyek yang pernah saya buat", detail: "Lihat detail", mitra_label: "Mitra", alat_label: "Komponen dan alat",
      sebelum: "Proyek sebelumnya", sesudah: "Proyek berikutnya", saring: "Saring proyek",
      mitra_judul: "Lima mitra favorit saya", n_proyek: "{n} proyek", hapus_mitra: "Tampilkan semua proyek",
      prestasi_judul: "Prestasi", ke_proyek: "Buka proyeknya", ke_robot: "Kemudikan robotnya",
      kontak_judul: "Mari berkolaborasi", kontak_isi: "Punya ide, proyek, atau pertanyaan? Tulis di sini.",
      f_nama: "Nama", f_pesan: "Pesan", f_nama_ph: "Nama Anda", f_pesan_ph: "Apa yang ingin Anda buat?",
      kirim_email: "Kirim lewat email", kirim_wa: "Kirim lewat WhatsApp", kirim_gh: "Kirim lewat GitHub", salin: "Salin pesan", tersalin: "Pesan tersalin",
      gagal_salin: "Browser menolak menyalin. Blok teksnya lalu salin manual.",
      catatan_gh: "Pesan terbuka sebagai issue publik di GitHub, jadi perlu akun GitHub dan bisa dibaca siapa saja.",
      catatan_email: "Tombol ini membuka aplikasi email Anda dengan pesan yang sudah terisi.",
      isi_dulu: "Tulis nama dan pesan dulu.", dari: "Pesan dari", temukan: "Temukan saya di", ke_atas: "Kembali ke atas"
    },
    en: {
      judul_tab: "Fendi Ardana Riadi, electronics engineer",
      lompat: "Skip to content",
      nav_tentang: "About", nav_keahlian: "Skills", nav_proyek: "Projects", nav_prestasi: "Awards", nav_kontak: "Contact",
      menu: "Menu", tutup: "Close", bahasa: "Choose language", tema: "Switch light or dark mode",
      hero_isi: "I'm an electronics engineer. I used to build football robots and design aircraft flight decks. Now I work on mechanical, electrical and plumbing systems for buildings at Indonesia's Ministry of Public Works.",
      lihat_proyek: "See 12 projects", hubungi: "Contact me",
      warna: "Pick your favourite colour", w_ungu: "Purple", w_biru: "Blue", w_hijau: "Green", w_merah: "Red",
      petunjuk_mouse: "Move your cursor over the pitch to drive the robot, then click to kick.",
      petunjuk_sentuh: "Drag the stick to drive the robot, then press Kick.",
      lapangan: "Robot football pitch. Arrow keys move the robot, space kicks the ball.",
      robot_asal: "Three omni wheels, like my holonomic robot",
      gol: "Goals", gol_seru: "GOAL!", roda: "Wheel speed (simulated)", otomatis: "Autoplay", tendang: "Kick", tuas: "Robot steering stick",
      foto_alt: "Fendi Ardana Riadi in a suit, holding a laptop and a medal",
      tentang_judul: "From robots, to aircraft, to buildings",
      tentang_isi: "The thread is the same: making hardware that works out in the field. I handle the circuits, the mechanics and the code, and spent two years teaching robotics at SMPN 19 Surabaya, a junior high school.",
      umur: "My age right now", thn: "years", hari: "days", jam: "hours", mnt: "minutes", dtk: "seconds",
      perjalanan: "Education and work history",
      keahlian_judul: "My skills pinout",
      keahlian_isi: "Choose a group or touch any pin.",
      semua: "All", mahir: "Advanced", dasar: "Basic", dipakai: "Used in", chip_awal: "17 tools in 6 groups",
      proyek_judul: "Projects I have built", detail: "See details", mitra_label: "Partner", alat_label: "Components and tools",
      sebelum: "Previous project", sesudah: "Next project", saring: "Filter projects",
      mitra_judul: "My five favourite partners", n_proyek: "{n} projects", hapus_mitra: "Show all projects",
      prestasi_judul: "Awards", ke_proyek: "Open the project", ke_robot: "Drive the robot",
      kontak_judul: "Let's collaborate", kontak_isi: "Have an idea, a project or a question? Write it here.",
      f_nama: "Name", f_pesan: "Message", f_nama_ph: "Your name", f_pesan_ph: "What would you like to build?",
      kirim_email: "Send by email", kirim_wa: "Send by WhatsApp", kirim_gh: "Send through GitHub", salin: "Copy message", tersalin: "Message copied",
      gagal_salin: "Your browser refused to copy. Select the text and copy it by hand.",
      catatan_gh: "Your message opens as a public GitHub issue, so you need a GitHub account and anyone can read it.",
      catatan_email: "This opens your email app with the message filled in.",
      isi_dulu: "Write your name and a message first.", dari: "Message from", temukan: "Find me on", ke_atas: "Back to top"
    }
  }
};

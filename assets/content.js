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
      detail: { id: ["Bagian riset dan pengembangan", "Smart TV Android 32 dan 43 inci"], en: ["Research and development", "32 and 43 inch Android smart TVs"] }
    },
    {
      logo: "images/logo-ptdi.svg",
      tahun: { id: "2022–2025", en: "2022–2025" },
      tempat: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" },
      peran: { id: "Flight deck system engineer, lalu software engineer", en: "Flight deck system engineer, then software engineer" },
      detail: {
        id: ["Divisi teknologi dan desain", "Sistem circuit breaker di flight deck pesawat N219", "Perangkat lunak hiburan penerbangan untuk helikopter VIP"],
        en: ["Technology and design division", "Circuit breaker system for the N219 flight deck", "In-flight entertainment software for a VIP helicopter"]
      }
    },
    {
      logo: "images/logo-gedung.svg",
      tahun: { id: "2025–kini", en: "2025–now" },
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
      { nama: "ARM STM32", tingkat: 2, proyek: ["robot-holonomik", "transfer-switch", "solar-tracker"] },
      { nama: "Arduino", tingkat: 2, proyek: ["pembersih-sensor"] },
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
      { nama: "MySQL", tingkat: 2, proyek: ["aplikasi-filter-air", "transfer-switch"] },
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
      alat: ["Android", "ESP32", "MySQL"] },
    { id: "transfer-switch", bidang: ["energi"], mitra: "PLN",
      judul: { id: "Transfer switch otomatis 3 fasa dengan pencatat data", en: "Three-phase automatic transfer switch with data logger" },
      ringkas: { id: "Perangkat yang memindahkan sumber listrik 3 fasa secara otomatis. Tegangan, arus, daya, dan faktor dayanya tampil di layar.", en: "A device that switches between three-phase power sources automatically. Voltage, current, power and power factor show on its display." },
      alat: ["STM32F4", "MySQL", "LCD"] },
    { id: "filter-air-portabel", bidang: ["air", "energi"], mitra: "ITS",
      judul: { id: "Filter air portabel bertenaga surya", en: "Portable solar-powered water filter" },
      ringkas: { id: "Penyaring air yang mudah dibawa dan mendapat listrik dari panel surya. Rangkanya dirancang dalam 3D sebelum dirakit.", en: "A water filter that is easy to carry and runs on a solar panel. The frame was designed in 3D before assembly." },
      alat: ["Autodesk Inventor", "Panel surya"] },
    { id: "pembersih-sensor", bidang: ["air"], mitra: "PDAM Surya Sembada",
      judul: { id: "Pembersih sensor air otomatis", en: "Automatic water sensor cleaner" },
      ringkas: { id: "Alat yang membersihkan sensor air secara otomatis. Mekaniknya dirancang dalam 3D, lalu dirakit bersama PCB dan panel kontrolnya.", en: "A machine that cleans water sensors automatically. The mechanism was designed in 3D, then assembled with its PCB and control panel." },
      alat: ["Arduino", "Motor servo", "Motor stepper", "Autodesk Inventor"] },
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
      alat: ["Logika fuzzy", "MAX9814", "Motor DC PG45", "BTS7960"] }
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
      { hasil: { id: "Pendanaan PKM-KC", en: "PKM-KC student grant" }, ket: { id: "Keranjang belanja yang mengikuti penggunanya", en: "Shopping cart that follows its user" }, proyek: "keranjang-pintar", sertifikat: "pkm-keranjang" },
      { hasil: { id: "Pendanaan PKM-KC", en: "PKM-KC student grant" }, ket: { id: "Robot asisten untuk penyandang kelumpuhan kaki, dengan kendali jarak jauh dan pengisian daya otomatis", en: "Assistant robot for people with paralysed legs, with long-distance control and automatic charging" }, sertifikat: "pkm-robot-asisten" } ] },
    { tahun: "2019", utama: true, isi: [
      { hasil: { id: "Juara 3 nasional", en: "3rd place, national" }, ket: { id: "Kontes Robot Indonesia, robot sepak bola beroda bersama tim ERSOW", en: "Indonesian Robot Contest, wheeled football robot with team ERSOW" }, sertifikat: "kri-nasional" },
      { hasil: { id: "Juara 2 regional IV", en: "2nd place, region IV" }, ket: { id: "Kontes Robot Indonesia, robot sepak bola beroda bersama tim ERSOW", en: "Indonesian Robot Contest, wheeled football robot with team ERSOW" }, sertifikat: "kri-regional" } ] },
    { tahun: "2017", isi: [
      { hasil: { id: "15 tim terbaik", en: "Top 15 teams" }, ket: { id: "Business Plan Competition, 12th Management Exposed, FEB Universitas Indonesia", en: "Business Plan Competition, 12th Management Exposed, Faculty of Economics and Business, Universitas Indonesia" }, sertifikat: "mx-ui" } ] }
  ],

  /* ---------- SERTIFIKAT ----------
     Gambar: images/sertifikat/<id>.webp, sisi terpanjang 1200 piksel.
     rasio = lebar dibagi tinggi gambar.
     Tutup dulu tanda tangan, NIP, dan kode QR sebelum mengunggah. */
  bidang_sertifikat: [
    { id: "juara",   nama: { id: "Penghargaan", en: "Awards" } },
    { id: "gedung",  nama: { id: "Bangunan gedung", en: "Buildings" } },
    { id: "terbang", nama: { id: "Penerbangan", en: "Aviation" } },
    { id: "digital", nama: { id: "Perangkat lunak dan data", en: "Software and data" } },
    { id: "kampus",  nama: { id: "Kampus dan magang", en: "Campus and internship" } }
  ],

  sertifikat: [
    { id: "mutu-bg", rasio: 1.41, bidang: "gedung", tahun: "2026", judul: { id: "Pengendalian mutu konstruksi bangunan gedung, aspek geoteknik", en: "Building construction quality control, geotechnical aspects" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "citra-radar", rasio: 1.53, bidang: "digital", tahun: "2026", judul: { id: "Citra radar untuk memantau deformasi area urban dengan Python", en: "Radar imagery for monitoring urban deformation with Python" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "risha", rasio: 1.53, bidang: "gedung", tahun: "2026", judul: { id: "Penerapan teknologi RISHA dalam penyediaan perumahan", en: "Applying RISHA modular house technology to housing provision" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "nlp", rasio: 1.53, bidang: "digital", tahun: "2026", judul: { id: "Analisis sentimen dengan natural language processing (NLP)", en: "Sentiment analysis with natural language processing (NLP)" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "bimtek-bgpl", rasio: 1.41, bidang: "gedung", tahun: "2026", judul: { id: "Standar, regulasi terbaru, dan pelajaran lapangan konstruksi bangunan gedung", en: "Standards, new regulations and lessons learned in building construction" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "ai-surveyor", rasio: 1.53, bidang: "digital", tahun: "2026", judul: { id: "AI for Modern Surveyors: formulir survei dan geotagging", en: "AI for Modern Surveyors: geo-enabled survey forms and geotagging" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "bim-cde", rasio: 1.53, bidang: "gedung", tahun: "2026", judul: { id: "Klinik BIM 43: dokumen proyek dengan common data environment", en: "BIM Clinic 43: project documents in a common data environment" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "rehab-rekon", rasio: 1.53, bidang: "gedung", tahun: "2025", judul: { id: "Pendampingan teknis rehabilitasi dan rekonstruksi pascabencana", en: "Technical assistance for post-disaster rehabilitation and reconstruction" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "bim-2025", rasio: 1.53, bidang: "gedung", tahun: "2025", judul: { id: "Klinik BIM 38: transformasi desain dengan BIM", en: "BIM Clinic 38: transforming design with BIM" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "cagar-budaya", rasio: 1.41, bidang: "gedung", tahun: "2025", judul: { id: "Pendokumentasian pelestarian cagar budaya", en: "Documenting cultural heritage conservation" }, oleh: { id: "Kementerian Pekerjaan Umum", en: "Ministry of Public Works" } },
    { id: "doa-6", rasio: 0.71, bidang: "terbang", tahun: "2024", judul: { id: "DOA Panel 6: avionik", en: "DOA Panel 6: Avionics" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "autocad", rasio: 0.71, bidang: "digital", tahun: "2024", judul: { id: "AutoCAD dasar", en: "Basic AutoCAD" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "illustrator", rasio: 0.71, bidang: "digital", tahun: "2024", judul: { id: "Adobe Illustrator", en: "Adobe Illustrator" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "doa-0", rasio: 0.71, bidang: "terbang", tahun: "2024", judul: { id: "DOA Panel 0: rekayasa sistem dan kustomisasi helikopter", en: "DOA Panel 0: System Engineering and helicopter customisation" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "doa-4", rasio: 0.71, bidang: "terbang", tahun: "2024", judul: { id: "DOA Panel 4: sistem mekanikal", en: "DOA Panel 4: Mechanical System" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "doa-7", rasio: 0.71, bidang: "terbang", tahun: "2024", judul: { id: "DOA Panel 7: powerplant", en: "DOA Panel 7: Powerplant" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "doa-5", rasio: 0.71, bidang: "terbang", tahun: "2023", judul: { id: "DOA Panel 5: interkoneksi kabel listrik (EWIS)", en: "DOA Panel 5: Electrical Wiring Interconnection System" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "doa-8", rasio: 0.71, bidang: "terbang", tahun: "2023", judul: { id: "DOA Panel 8: flight deck", en: "DOA Panel 8: Flight Deck" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "manufaktur", rasio: 0.77, bidang: "terbang", tahun: "2023", judul: { id: "Proses desain dan manufaktur", en: "Design and Manufacture Process" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "sms-doa", rasio: 0.77, bidang: "terbang", tahun: "2023", judul: { id: "Safety Management System untuk Design Organization Approval", en: "Safety Management System for Design Organization Approval" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "aircraft-basic", rasio: 0.71, bidang: "terbang", tahun: "2023", judul: { id: "Pengetahuan dasar pesawat", en: "Basic Aircraft Knowledge" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "cpp", rasio: 0.71, bidang: "digital", tahun: "2023", judul: { id: "Pemrograman berorientasi objek dengan C++", en: "Object-Oriented Programming with C++" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "airworthiness", rasio: 0.71, bidang: "terbang", tahun: "2023", judul: { id: "Kelaikudaraan dasar", en: "Basic Airworthiness" }, oleh: { id: "PT Dirgantara Indonesia", en: "Indonesian Aerospace (PT Dirgantara Indonesia)" } },
    { id: "tensorflow", rasio: 1.29, bidang: "digital", tahun: "2021", judul: { id: "Implementasi CNN dengan TensorFlow", en: "CNN Implementation with TensorFlow" }, oleh: { id: "PENS dan Larung Dipantara", en: "PENS and Larung Dipantara" } },
    { id: "pkm-keranjang", rasio: 1.42, bidang: "juara", tahun: "2020", judul: { id: "Pendanaan PKM-KC: keranjang belanja yang mengikuti penggunanya", en: "PKM-KC grant: shopping cart that follows its user" }, oleh: { id: "Kementerian Pendidikan dan Kebudayaan", en: "Ministry of Education and Culture" } },
    { id: "pkm-robot-asisten", rasio: 1.42, bidang: "juara", tahun: "2020", judul: { id: "Pendanaan PKM-KC: robot asisten bagi penyandang lumpuh kaki", en: "PKM-KC grant: assistant robot for people with paralysed legs" }, oleh: { id: "Kementerian Pendidikan dan Kebudayaan", en: "Ministry of Education and Culture" } },
    { id: "pdam", rasio: 0.71, bidang: "kampus", tahun: "2020", judul: { id: "Praktik kerja industri dengan hasil baik sekali", en: "Industrial internship, graded very good" }, oleh: { id: "PDAM Surya Sembada Surabaya", en: "PDAM Surya Sembada, Surabaya water utility" } },
    { id: "jrc-pembina", rasio: 1.41, bidang: "kampus", tahun: "2019", judul: { id: "Pembina di Java Robot Contest X, kategori Connected System", en: "Team mentor at Java Robot Contest X, Connected System category" }, oleh: { id: "PENS", en: "PENS" } },
    { id: "kri-nasional", rasio: 1.41, bidang: "juara", tahun: "2019", judul: { id: "Juara 3 nasional Kontes Robot Indonesia, sepak bola beroda", en: "3rd place, national Indonesian Robot Contest, wheeled football" }, oleh: { id: "Kementerian Riset, Teknologi, dan Pendidikan Tinggi", en: "Ministry of Research, Technology and Higher Education" } },
    { id: "isrsc", rasio: 1.48, bidang: "kampus", tahun: "2019", judul: { id: "The 7th Indonesian Symposium on Robotic Systems and Control", en: "The 7th Indonesian Symposium on Robotic Systems and Control" }, oleh: { id: "Universitas Dian Nuswantoro", en: "Universitas Dian Nuswantoro" } },
    { id: "kri-regional", rasio: 1.41, bidang: "juara", tahun: "2019", judul: { id: "Juara 2 regional IV Kontes Robot Indonesia, sepak bola beroda", en: "2nd place, region IV Indonesian Robot Contest, wheeled football" }, oleh: { id: "Kementerian Riset, Teknologi, dan Pendidikan Tinggi", en: "Ministry of Research, Technology and Higher Education" } },
    { id: "mx-ui", rasio: 1.41, bidang: "juara", tahun: "2017", judul: { id: "15 tim terbaik 12th Management Exposed Business Plan Competition", en: "Top 15 teams, 12th Management Exposed Business Plan Competition" }, oleh: { id: "FEB Universitas Indonesia", en: "Faculty of Economics and Business, Universitas Indonesia" } }
  ],

  /* ---------- TEKS HALAMAN ---------- */
  teks: {
    id: {
      judul_tab: "Fendi Ardana Riadi, engineer elektronika",
      lompat: "Langsung ke isi",
      nav_tentang: "Tentang", nav_keahlian: "Keahlian", nav_proyek: "Proyek", nav_prestasi: "Prestasi", nav_sertifikat: "Sertifikat", nav_kontak: "Kontak",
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
      prestasi_judul: "Prestasi", ke_proyek: "Buka proyeknya", ke_robot: "Kemudikan robotnya", ke_sertifikat: "Lihat sertifikat",
      sertifikat_judul: "Sertifikat", sertifikat_isi: "Geser untuk menelusuri, klik untuk memperbesar. Tanda tangan, NIP, dan kode verifikasi sengaja disamarkan.",
      saring_sertifikat: "Saring sertifikat", kelompok_keahlian: "Kelompok keahlian", perbesar: "Perbesar", s_sebelum: "Sebelumnya", s_sesudah: "Berikutnya", jalur: "Pemindai sertifikat. Tombol panah berpindah sertifikat, Enter memperbesar.", dari_n: "dari {n}", jeda: "Jeda", putar: "Putar", buka_daftar: "Lihat dalam daftar", tutup_daftar: "Tutup daftar",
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
      nav_tentang: "About", nav_keahlian: "Skills", nav_proyek: "Projects", nav_prestasi: "Awards", nav_sertifikat: "Certificates", nav_kontak: "Contact",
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
      prestasi_judul: "Awards", ke_proyek: "Open the project", ke_robot: "Drive the robot", ke_sertifikat: "View certificate",
      sertifikat_judul: "Certificates", sertifikat_isi: "Drag to browse, click to enlarge. Signatures, ID numbers and verification codes are blurred on purpose.",
      saring_sertifikat: "Filter certificates", kelompok_keahlian: "Skill groups", perbesar: "Enlarge", s_sebelum: "Previous", s_sesudah: "Next", jalur: "Certificate scanner. Arrow keys move between certificates, Enter enlarges.", dari_n: "of {n}", jeda: "Pause", putar: "Play", buka_daftar: "View as a list", tutup_daftar: "Close the list",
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

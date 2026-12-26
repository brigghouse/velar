export default {
  ui: {
    tabPlan: "Rencana",
    heroTitle: "Browser Anda bercerita tentang Anda lebih banyak dari yang Anda kira",
    heroText: "Velar memblokir pelacak di Safari dan memandu Anda melalui pengaturan privasi iPhone. Gratis, sumber terbuka, dan tidak mengirim data ke mana pun.",
    enableTitle: "Aktifkan Velar di Safari",
    openSettings: "Buka Pengaturan",
    featuresTitle: "Yang dilakukannya di Safari",
    limitsTitle: "Hal yang tidak dilindungi Velar",
    noServers: "Velar tidak punya server, akun, atau analitik. App ini tidak terhubung ke internet.",
    deviceTitle: "Pengaturan iPhone",
    deviceFooter: "iOS tidak mengizinkan app mana pun membaca atau mengubah pengaturan ini. Centang sendiri setelah Anda memeriksanya: centang hanya disimpan di iPhone ini. Nama-namanya sesuai iOS 26 dan bisa sedikit berbeda di versi lain.",
    planError: "Rencana tidak dapat dimuat.",
    progress: "{done} dari {total} selesai",
    done: "Selesai",
    pending: "Belum",
  },
  enableSteps: [
    "Buka app ini sekali, lalu buka Pengaturan, App, Safari.",
    "Ketuk Ekstensi dan aktifkan Velar.",
    "Di Safari, ketuk tombol di bar alamat dan buka Velar.",
    "Ketuk “Perbaiki semua yang disarankan”. Safari menerapkan pemblokiran dengan sendirinya.",
  ],
  safariFeatures: [
    "Memblokir pelacak, server iklan, serta situs malware atau phishing.",
    "Opsional: memaksakan HTTPS, menghapus pemberitahuan cookie dan widget media sosial, mengirim sinyal “jangan jual data saya”, dan membuang penanda pelacak dari tautan.",
    "Menunjukkan data apa tentang iPhone Anda yang bisa dibaca situs web mana pun.",
    "Anda bisa menjeda situs mana pun yang berhenti berfungsi.",
  ],
  groups: {
    safari: "Safari",
    system: "Sistem",
    apps: "App",
    account: "Akun dan perangkat",
  },
  guides: {
    crossSite: {
      title: "Cegah Pelacakan Lintas Situs",
      path: "Pengaturan, App, Safari",
      why: "Mencegah perusahaan yang sama mengenali Anda di berbagai situs. Sebaiknya aktif.",
    },
    hideIP: {
      title: "Sembunyikan Alamat IP",
      path: "Pengaturan, App, Safari, Sembunyikan Alamat IP",
      why: "Pilih untuk menyembunyikannya dari pelacak: pelacak yang dikenal tidak lagi melihat alamat IP Anda.",
    },
    fingerprint: {
      title: "Perlindungan Pelacakan dan Sidik Jari Lanjutan",
      path: "Pengaturan, App, Safari, Lanjutan",
      why: "Pilih opsi yang mencakup semua penelusuran. Secara default hanya bekerja di Penelusuran Pribadi.",
    },
    adMeasurement: {
      title: "Pengukuran Iklan yang Mempertahankan Privasi",
      path: "Pengaturan, App, Safari, Lanjutan",
      why: "Matikan agar Safari tidak memberi tahu pengiklan apakah sebuah iklan berhasil.",
    },
    searchSuggestions: {
      title: "Saran Mesin Pencari",
      path: "Pengaturan, App, Safari",
      why: "Matikan agar yang Anda ketik tidak dikirim huruf demi huruf ke mesin pencari.",
    },
    searchEngine: {
      title: "Mesin Pencari",
      path: "Pengaturan, App, Safari, Mesin Pencari",
      why: "Pilih yang tidak membuat profil Anda, seperti DuckDuckGo. Anda bisa mengatur yang berbeda untuk Penelusuran Pribadi.",
    },
    fraudWarning: {
      title: "Peringatan Situs Web Palsu",
      path: "Pengaturan, App, Safari",
      why: "Biarkan aktif. Anda diperingatkan sebelum membuka situs phishing.",
    },
    privateLock: {
      title: "Perlukan Kode Sandi untuk Membuka Penelusuran Pribadi",
      path: "Pengaturan, App, Safari",
      why: "Aktifkan agar tidak ada yang melihat tab pribadi Anda jika mereka memegang iPhone Anda. Pada iPhone dengan Face ID, pengaturan ini menyebut Face ID, bukan kode sandi.",
    },
    appTracking: {
      title: "Hentikan app meminta untuk melacak Anda",
      path: "Pengaturan, Privasi & Keamanan, Pelacakan",
      why: "Matikan sakelar utama di layar itu, dan setiap app mendapat jawaban “tidak” tanpa bertanya kepada Anda.",
    },
    appleAds: {
      title: "Iklan yang dipersonalisasi dari Apple",
      path: "Pengaturan, Privasi & Keamanan, Pengiklanan Apple",
      why: "Matikan agar Apple tidak memakai data Anda untuk memilih iklan.",
    },
    analytics: {
      title: "Analisis & Peningkatan",
      path: "Pengaturan, Privasi & Keamanan, Analisis & Peningkatan",
      why: "Matikan pembagian data penggunaan iPhone dan Siri.",
    },
    mailPrivacy: {
      title: "Privasi di Mail",
      path: "Pengaturan, App, Mail",
      why: "Aktifkan perlindungan privasi agar pengirim tidak bisa tahu kapan atau dari mana Anda membuka email.",
    },
    wifiAddress: {
      title: "Alamat Wi-Fi pribadi",
      path: "Pengaturan, Wi-Fi, huruf “i” di samping jaringan Anda",
      why: "Biarkan alamat pribadi aktif agar jaringan tidak bisa mengenali iPhone Anda dari alamat pabriknya.",
    },
    locationApps: {
      title: "Lokasi per app",
      path: "Pengaturan, Privasi & Keamanan, Layanan Lokasi",
      why: "Untuk setiap app, izinkan akses hanya saat Anda memakainya atau tidak sama sekali, dan matikan lokasi akurat jika tidak diperlukan.",
    },
    appPermissions: {
      title: "Foto, Kontak, Mikrofon, dan Kamera",
      path: "Pengaturan, Privasi & Keamanan",
      why: "Periksa setiap izin dan cabut akses dari app yang tidak membutuhkannya. Untuk Foto, beri akses hanya ke foto yang Anda pilih.",
    },
    localNetwork: {
      title: "Jaringan Lokal dan Bluetooth",
      path: "Pengaturan, Privasi & Keamanan",
      why: "Dengan izin ini, sebuah app bisa melihat perangkat lain yang ada di rumah Anda. Cabut jika app tidak membutuhkannya.",
    },
    safetyCheck: {
      title: "Pemeriksaan Keselamatan",
      path: "Pengaturan, Privasi & Keamanan, Pemeriksaan Keselamatan",
      why: "Tinjau dengan siapa Anda berbagi lokasi, foto, dan akses, dan putuskan semuanya sekaligus jika perlu.",
    },
    passcode: {
      title: "Kode sandi enam digit atau lebih",
      path: "Pengaturan, bagian kode sandi",
      why: "Kode sandi melindungi semua yang lain jika iPhone Anda hilang. Aktifkan juga perlindungan untuk perangkat yang dicuri.",
    },
    advancedData: {
      title: "Enkripsi ujung ke ujung di iCloud",
      path: "Pengaturan, nama Anda, iCloud",
      why: "Aktifkan perlindungan data tingkat lanjut untuk mengenkripsi cadangan, foto, dan catatan Anda dari ujung ke ujung. Simpan kunci pemulihan baik-baik: Apple tidak bisa membantu jika Anda kehilangannya.",
    },
  },
  limits: [
    "Velar tidak menyembunyikan alamat IP Anda dari situs yang Anda kunjungi. Untuk itu diperlukan VPN tepercaya atau Tor.",
    "Velar tidak membuat Anda anonim terhadap orang yang menargetkan Anda.",
    "Velar hanya bekerja di Safari. Velar tidak bisa melihat atau memblokir apa yang dilakukan app lain.",
    "Velar tidak melindungi data yang Anda serahkan sendiri saat masuk ke akun atau mengisi formulir.",
  ],
};

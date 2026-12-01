const CONFIG = {
  whatsappNumber: "6281234567890",
  email: "",
  propertyName: "Rimba Nusa",
  location: "Indonesia",
  heroVideoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  heroVideoCreditUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video",
};

const image = (id, width = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=72`;

const activities = [
  {
    slug: "jelajah-curug",
    category: "Air terjun",
    categoryEn: "Waterfall",
    title: "Jelajah Curug",
    titleEn: "Waterfall Walk",
    duration: "3 jam",
    durationEn: "3 hours",
    difficulty: "Mudah",
    difficultyEn: "Easy",
    distance: "2,5 km",
    age: "6+",
    season: "Sepanjang tahun",
    seasonEn: "Year-round",
    price: 185000,
    priceUnit: "per orang",
    priceUnitEn: "per person",
    featured: true,
    summary: "Menyusuri jalur hijau menuju air terjun tersembunyi, ditemani pemandu lokal.",
    summaryEn: "Follow a leafy trail to a quiet waterfall with a local guide.",
    description:
      "Pelankan langkah, hirup udara hutan, dan dengarkan suara air yang makin dekat. Perjalanan santai ini melewati kebun warga dan jalur rindang sebelum tiba di air terjun. Pemandu lokal akan berbagi cerita tentang alam dan kehidupan di sekitar desa.",
    descriptionEn:
      "Slow down, breathe in the forest air, and follow the sound of the water. This gentle walk passes village gardens and shaded paths before arriving at the falls. Your local guide shares stories about the landscape and village life.",
    itinerary: [
      ["08.00", "Bertemu pemandu dan menikmati minuman hangat"],
      ["08.30", "Berjalan santai melewati kebun dan jalur hutan"],
      ["10.00", "Waktu bebas di sekitar air terjun"],
      ["11.00", "Kembali ke titik awal"],
    ],
    included: ["Pemandu lokal", "Air minum isi ulang", "Tiket masuk kawasan"],
    excluded: ["Transportasi menuju titik kumpul", "Makan siang"],
    essentials: ["Sepatu yang nyaman dan tidak licin", "Baju ganti dan tas kecil", "Botol minum pribadi"],
    faqs: [
      ["Apakah saya perlu bisa berenang?", "Tidak. Aktivitas ini berfokus pada jalan kaki; ikuti arahan pemandu dan tetap di area aman."],
      ["Bagaimana jika hujan?", "Pemandu akan mengecek kondisi jalur. Jadwal dapat berubah atau dibatalkan bila jalur tidak aman."],
      ["Apakah anak-anak boleh ikut?", "Anak usia 6 tahun ke atas dapat ikut dengan pendampingan orang dewasa."],
    ],
    faqsEn: [
      ["Do I need to know how to swim?", "No. This experience is a guided walk; please follow your guide and stay in designated safe areas."],
      ["What happens if it rains?", "Your guide will check trail conditions. The walk may be changed or cancelled if the trail is unsafe."],
      ["Can children join?", "Children aged 6 and older may join when accompanied by an adult."],
    ],
    image: image("photo-1432405972618-c60b0225b8f9"),
    gallery: [
      image("photo-1432405972618-c60b0225b8f9"),
      image("photo-1470770841072-f978cf4d019e"),
      image("photo-1448375240586-882707db888b"),
    ],
    alt: "Air terjun mengalir di tengah hutan hijau",
  },
  {
    slug: "trek-pagi",
    category: "Trekking",
    categoryEn: "Trekking",
    title: "Trek Pagi di Punggung Bukit",
    titleEn: "Morning Ridge Trek",
    duration: "4 jam",
    durationEn: "4 hours",
    difficulty: "Menengah",
    difficultyEn: "Moderate",
    distance: "5 km",
    age: "12+",
    season: "Apr–Okt",
    seasonEn: "Apr–Oct",
    price: 250000,
    priceUnit: "per orang",
    priceUnitEn: "per person",
    featured: true,
    summary: "Mulai sebelum matahari terbit untuk menyambut pagi dari punggung bukit.",
    summaryEn: "Set off before sunrise and welcome the morning from the ridge.",
    description:
      "Awali hari dengan jalur menanjak yang pelan-pelan membuka pemandangan lembah. Kita berhenti untuk sarapan ringan, beristirahat, dan menikmati pagi sebelum kembali ke desa.",
    descriptionEn:
      "Start the day on a gentle climb that gradually opens up to a valley view. Pause for a light breakfast and a quiet moment before making your way back to the village.",
    itinerary: [
      ["04.30", "Bertemu pemandu dan pemeriksaan perlengkapan"],
      ["05.00", "Memulai pendakian dengan ritme santai"],
      ["06.30", "Sarapan ringan dan menikmati pemandangan"],
      ["08.30", "Kembali ke titik awal"],
    ],
    included: ["Pemandu lokal", "Sarapan ringan", "Air minum isi ulang"],
    excluded: ["Transportasi menuju titik kumpul", "Perlengkapan pribadi"],
    essentials: ["Sepatu trekking", "Jaket ringan", "Lampu kepala"],
    faqs: [
      ["Apakah pendakian ini cocok untuk pemula?", "Jalurnya berkategori menengah. Peserta perlu nyaman berjalan menanjak selama beberapa jam."],
      ["Apa yang terjadi jika cuaca buruk?", "Pemandu akan menilai kondisi sebelum berangkat. Jadwal dapat ditunda bila cuaca tidak mendukung."],
      ["Apakah sarapan disediakan?", "Sarapan ringan termasuk dalam pengalaman ini."],
    ],
    faqsEn: [
      ["Is this trek suitable for beginners?", "The route is rated moderate. Guests should be comfortable walking uphill for a few hours."],
      ["What if the weather is poor?", "Your guide will assess conditions before setting out. The trek may be postponed if the weather is unsuitable."],
      ["Is breakfast provided?", "A light breakfast is included in this experience."],
    ],
    image: image("photo-1551632811-561732d1e306"),
    gallery: [
      image("photo-1551632811-561732d1e306"),
      image("photo-1470770841072-f978cf4d019e"),
      image("photo-1500530855697-b586d89ba3ee"),
    ],
    alt: "Wisatawan berjalan di jalur alam pegunungan",
  },
  {
    slug: "cerita-kebun-kopi",
    category: "Budaya & kuliner",
    categoryEn: "Culture & food",
    title: "Cerita dari Kebun Kopi",
    titleEn: "From the Coffee Garden",
    duration: "2 jam",
    durationEn: "2 hours",
    difficulty: "Mudah",
    difficultyEn: "Easy",
    distance: "1 km",
    age: "Semua usia",
    ageEn: "All ages",
    season: "Sepanjang tahun",
    seasonEn: "Year-round",
    price: 150000,
    priceUnit: "per orang",
    priceUnitEn: "per person",
    featured: false,
    summary: "Mampir ke kebun, belajar proses panen, lalu menikmati secangkir kopi lokal.",
    summaryEn: "Visit a garden, learn about the harvest, then enjoy a cup of local coffee.",
    description:
      "Kunjungan santai ke kebun bersama warga yang merawatnya. Kenali tanaman, dengar cerita panen, dan tutup pengalaman dengan mencicipi kopi lokal.",
    descriptionEn:
      "Take an easy-going visit to a garden with the people who care for it. Learn about the plants and harvest, then finish with a taste of locally grown coffee.",
    itinerary: [
      ["09.00", "Bertemu tuan rumah di kebun"],
      ["09.20", "Tur singkat dan cerita proses panen"],
      ["10.00", "Menyeduh dan mencicipi kopi"],
    ],
    included: ["Pemandu kebun", "Kopi atau teh lokal", "Camilan sederhana"],
    excluded: ["Transportasi menuju kebun", "Belanja produk kebun"],
    essentials: ["Topi atau pelindung matahari", "Sepatu nyaman"],
    faqs: [
      ["Apakah aktivitas berlangsung saat musim panen?", "Pengalaman mengikuti kondisi kebun. Pengelola akan memberi kabar tentang kegiatan yang tersedia saat kunjungan."],
      ["Apakah tersedia pilihan minuman non-kopi?", "Ya, teh lokal tersedia sebagai pilihan."],
      ["Apakah kegiatan ini cocok untuk anak-anak?", "Kegiatannya santai dan semua usia dapat ikut dengan pendampingan orang dewasa."],
    ],
    faqsEn: [
      ["Does this experience run during harvest season?", "Activities depend on garden conditions. The host will share what's available during your visit."],
      ["Is there a non-coffee drink option?", "Yes, local tea is available."],
      ["Is this activity suitable for children?", "This is an easy-going activity and all ages may join with adult supervision."],
    ],
    image: image("photo-1442512595331-e89e73853f31"),
    gallery: [
      image("photo-1442512595331-e89e73853f31"),
      image("photo-1445116572660-236099ec97a0"),
      image("photo-1448375240586-882707db888b"),
    ],
    alt: "Secangkir kopi lokal di meja kayu",
  },
];

const rooms = [
  {
    slug: "pondok-rimba",
    title: "Pondok Rimba",
    titleEn: "Forest Cottage",
    type: "Pondok keluarga",
    typeEn: "Family cottage",
    capacity: 4,
    beds: "1 king + 2 single",
    size: "42 m²",
    price: 950000,
    weekend: 1100000,
    amenityCodes: ["hot", "breakfast", "wifi"],
    label: "Favorit",
    labelEn: "Guest favorite",
    featured: true,
    amenities: ["Balkon pribadi", "Air panas", "Sarapan lokal", "Kipas langit-langit", "Wi-Fi"],
    amenitiesEn: ["Private balcony", "Hot shower", "Local breakfast", "Ceiling fan", "Wi-Fi"],
    rules:
      "Check-in mulai pukul 14.00 dan check-out pukul 12.00. Anak-anak dipersilakan dengan pengawasan orang dewasa. Area kamar bebas asap rokok.",
    rulesEn:
      "Check-in from 2 pm and check-out by noon. Children are welcome with adult supervision. Smoking is not permitted in guest rooms.",
    description: "Pondok hangat dengan teras teduh dan pemandangan taman yang tenang.",
    descriptionEn: "A welcoming cottage with a shaded porch and peaceful garden views.",
    image: image("photo-1449158743715-0a90ebb6d2d8"),
    gallery: [
      image("photo-1449158743715-0a90ebb6d2d8"),
      image("photo-1449247709967-d4461a6a6103"),
      image("photo-1611892440504-42a792e24d32"),
    ],
    alt: "Pondok kayu hangat di antara pepohonan",
  },
  {
    slug: "kamar-kanopi",
    title: "Kamar Kanopi",
    titleEn: "Canopy Room",
    type: "Kamar double",
    typeEn: "Double room",
    capacity: 2,
    beds: "1 queen",
    size: "28 m²",
    price: 650000,
    weekend: 780000,
    amenityCodes: ["hot", "breakfast", "wifi"],
    label: "Pemandangan hijau",
    labelEn: "Garden view",
    featured: true,
    amenities: ["Balkon bersama", "Air panas", "Sarapan lokal", "Wi-Fi"],
    amenitiesEn: ["Shared balcony", "Hot shower", "Local breakfast", "Wi-Fi"],
    rules:
      "Check-in mulai pukul 14.00 dan check-out pukul 12.00. Anak-anak dipersilakan dengan pengawasan orang dewasa. Area kamar bebas asap rokok.",
    rulesEn:
      "Check-in from 2 pm and check-out by noon. Children are welcome with adult supervision. Smoking is not permitted in guest rooms.",
    description: "Kamar untuk berdua dengan cahaya pagi dan suasana yang menenangkan.",
    descriptionEn: "A restful room for two, filled with soft morning light.",
    image: image("photo-1611892440504-42a792e24d32"),
    gallery: [
      image("photo-1611892440504-42a792e24d32"),
      image("photo-1449247709967-d4461a6a6103"),
      image("photo-1616594039964-ae9021a400a0"),
    ],
    alt: "Kamar homestay sederhana dengan tempat tidur nyaman",
  },
  {
    slug: "rumah-keluarga",
    title: "Rumah Keluarga",
    titleEn: "Family House",
    type: "Rumah privat",
    typeEn: "Private house",
    capacity: 6,
    beds: "2 queen + 2 single",
    size: "68 m²",
    price: 1250000,
    weekend: 1450000,
    amenityCodes: ["hot", "breakfast", "wifi", "living"],
    label: "Ruang lebih luas",
    labelEn: "Extra space",
    featured: false,
    amenities: ["Ruang keluarga", "Teras taman", "Air panas", "Sarapan lokal", "Wi-Fi"],
    amenitiesEn: ["Living room", "Garden terrace", "Hot shower", "Local breakfast", "Wi-Fi"],
    rules:
      "Check-in mulai pukul 14.00 dan check-out pukul 12.00. Mohon menghormati jam tenang dan lingkungan sekitar.",
    rulesEn:
      "Check-in from 2 pm and check-out by noon. Please respect quiet hours and the surrounding community.",
    description: "Ruang berkumpul yang nyaman untuk keluarga dan rombongan kecil.",
    descriptionEn: "A generous shared space for families and small groups.",
    image: image("photo-1449158743715-0a90ebb6d2d8"),
    gallery: [
      image("photo-1449158743715-0a90ebb6d2d8"),
      image("photo-1600210492486-724fe5c67fb0"),
      image("photo-1616486338812-3dadae4b4ace"),
    ],
    alt: "Rumah kecil dengan ruang keluarga dan pemandangan hijau",
  },
];

const articles = [
  {
    slug: "jalan-pelan-ke-alam",
    category: "Panduan",
    categoryEn: "Guide",
    date: "12 Nov 2026",
    read: "5 menit baca",
    readEn: "5 min read",
    title: "Cara sederhana merencanakan akhir pekan di alam",
    titleEn: "A gentler way to plan a weekend in nature",
    summary: "Catatan kecil agar perjalanan singkat terasa lebih lapang dan tidak terburu-buru.",
    summaryEn: "A few thoughtful notes for a short trip that feels unrushed.",
    image: image("photo-1470770841072-f978cf4d019e"),
    alt: "Pemandangan perbukitan hijau pada pagi hari",
    paragraphs: [
      "Perjalanan yang menyenangkan tidak selalu dimulai dari daftar panjang tempat yang harus dikunjungi. Kadang, memberi ruang untuk satu jalan pagi dan secangkir minuman hangat sudah cukup untuk mengubah suasana akhir pekan.",
      "Sebelum berangkat, pilih satu atau dua kegiatan yang paling ingin dilakukan. Simpan waktu di antaranya untuk beristirahat, berjalan santai, atau mengikuti rekomendasi warga setempat.",
      "Periksa prakiraan cuaca dan siapkan pakaian yang nyaman. Untuk perjalanan ke alam, sepatu yang tidak licin dan botol minum isi ulang sering kali lebih berguna daripada membawa terlalu banyak barang.",
    ],
    paragraphsEn: [
      "A lovely trip doesn't have to begin with a long list of places to visit. Sometimes all it takes to shift the pace of a weekend is a morning walk and a warm drink.",
      "Before you set out, choose one or two things you'd most like to do. Leave a little room in between to rest, take an easy walk, or follow a local recommendation.",
      "Check the forecast and pack comfortable clothes. For a day in nature, shoes with good grip and a refillable water bottle are often more useful than bringing too much.",
    ],
  },
  {
    slug: "bekal-jalan-setapak",
    category: "Aktivitas",
    categoryEn: "Activities",
    date: "04 Nov 2026",
    read: "4 menit baca",
    readEn: "4 min read",
    title: "Apa yang perlu dibawa untuk jalan setapak?",
    titleEn: "What to bring for a trail walk",
    summary: "Perlengkapan ringan untuk menikmati jalur dengan nyaman dan lebih siap.",
    summaryEn: "A light packing list to feel more comfortable and prepared.",
    image: image("photo-1551632811-561732d1e306"),
    alt: "Jalur trekking di tengah alam",
    paragraphs: [
      "Tidak perlu membawa banyak barang untuk perjalanan singkat. Sepatu yang nyaman, air minum, pelindung dari matahari, dan lapisan baju tambahan adalah awal yang baik.",
      "Jika jalur melewati area basah, pilih alas kaki yang punya cengkeraman baik. Simpan barang penting dalam kantong kecil yang mudah dijangkau.",
      "Tanyakan kepada pemandu lokal tentang kondisi jalur hari itu. Cuaca dan kondisi alam bisa berubah, jadi dengarkan arahan dan berjalan sesuai kemampuan.",
    ],
    paragraphsEn: [
      "You don't need to pack much for a short outing. Comfortable shoes, drinking water, sun protection, and an extra layer are a good start.",
      "If the trail passes through wet areas, choose footwear with good grip. Keep essentials in a small bag that's easy to reach.",
      "Ask your local guide about trail conditions that day. Weather and the landscape can change, so listen to advice and walk at your own pace.",
    ],
  },
  {
    slug: "ritme-pagi-desa",
    category: "Budaya",
    categoryEn: "Culture",
    date: "22 Okt 2026",
    read: "6 menit baca",
    readEn: "6 min read",
    title: "Mengenal ritme pagi di desa",
    titleEn: "Getting to know the rhythm of a village morning",
    summary: "Pagi hari adalah waktu yang pas untuk berjalan perlahan dan menyapa sekitar.",
    summaryEn: "Morning is a lovely time to walk slowly and greet your surroundings.",
    image: image("photo-1470252649378-9c29740c9fa8"),
    alt: "Cahaya matahari pagi menyentuh pemandangan alam",
    paragraphs: [
      "Pagi di tempat yang baru selalu membawa hal kecil untuk diperhatikan: udara yang lebih sejuk, kebun yang mulai hidup, atau sapaan singkat di jalan.",
      "Berjalanlah dengan tenang dan ikuti kebiasaan setempat. Bila ingin memotret warga atau rumah, minta izin terlebih dahulu.",
      "Perjalanan yang berkesan sering tumbuh dari perhatian kecil, bukan dari seberapa jauh kita pergi.",
    ],
    paragraphsEn: [
      "A morning in a new place offers little things to notice: cooler air, gardens coming to life, or a passing hello on the road.",
      "Take your time and follow local customs. If you'd like to photograph residents or their homes, please ask first.",
      "Meaningful journeys often grow from small moments of attention, not from how far we go.",
    ],
  },
];

const galleryItems = [
  { src: image("photo-1448375240586-882707db888b"), alt: "Hutan hijau yang diselimuti cahaya pagi", altEn: "Green forest in the morning light", caption: "Pagi di hutan", captionEn: "Morning in the forest", category: "Alam", categoryEn: "Nature" },
  { src: image("photo-1449158743715-0a90ebb6d2d8"), alt: "Pondok kayu dikelilingi pepohonan", altEn: "Wooden cottage surrounded by trees", caption: "Sudut pondok", captionEn: "A cottage corner", category: "Homestay", categoryEn: "Stay" },
  { src: image("photo-1432405972618-c60b0225b8f9"), alt: "Air terjun di antara bebatuan", altEn: "Waterfall flowing between rocks", caption: "Jalur menuju air", captionEn: "The path to the falls", category: "Aktivitas", categoryEn: "Activities" },
  { src: image("photo-1470770841072-f978cf4d019e"), alt: "Lembah hijau di bawah langit cerah", altEn: "Green valley beneath a bright sky", caption: "Lembah dari kejauhan", captionEn: "The valley from above", category: "Alam", categoryEn: "Nature" },
  { src: image("photo-1442512595331-e89e73853f31"), alt: "Secangkir kopi hangat di atas meja", altEn: "A warm cup of coffee on the table", caption: "Seduhan pagi", captionEn: "A morning brew", category: "Kuliner", categoryEn: "Food" },
  { src: image("photo-1611892440504-42a792e24d32"), alt: "Kamar terang dengan tempat tidur nyaman", altEn: "Bright room with a comfortable bed", caption: "Kamar Kanopi", captionEn: "The Canopy Room", category: "Homestay", categoryEn: "Stay" },
  { src: image("photo-1551632811-561732d1e306"), alt: "Perjalanan menyusuri jalur hutan", altEn: "A walk along a forest trail", caption: "Langkah bersama", captionEn: "Walking together", category: "Aktivitas", categoryEn: "Activities" },
  { src: image("photo-1470252649378-9c29740c9fa8"), alt: "Sinar matahari keemasan di pagi hari", altEn: "Golden morning sunlight", caption: "Cahaya pagi", captionEn: "Morning light", category: "Alam", categoryEn: "Nature" },
  { src: image("photo-1600210492486-724fe5c67fb0"), alt: "Ruang santai hangat bernuansa kayu", altEn: "A warm, wood-accented sitting room", caption: "Ruang untuk rehat", captionEn: "A place to rest", category: "Homestay", categoryEn: "Stay" },
];

const faqs = [
  { group: "booking", question: "Bagaimana cara memesan homestay?", questionEn: "How do I book a stay?", answer: "Pilih kamar dan tanggal yang diinginkan melalui formulir. Permintaanmu akan diteruskan ke pengelola untuk konfirmasi ketersediaan dan detail pembayaran.", answerEn: "Choose a room and date in the form. The host will follow up to confirm availability and payment details." },
  { group: "booking", question: "Apakah pembayaran dilakukan di website?", questionEn: "Can I pay on the website?", answer: "Belum. Pemesanan pada versi ini berupa permintaan booking yang dikonfirmasi langsung oleh pengelola. Jangan mengirim detail kartu pembayaran melalui formulir.", answerEn: "Not yet. Bookings are requests that the host confirms directly. Please do not send payment card details through the form." },
  { group: "access", question: "Bagaimana cara menuju lokasi?", questionEn: "How do I get to the property?", answer: "Petunjuk perjalanan dan titik jemput akan dibagikan oleh pengelola setelah lokasi properti dikonfirmasi. Hubungi kami sebelum berangkat untuk mendapatkan arahan terbaru.", answerEn: "The host will share directions and pickup details once the property address has been confirmed. Please get in touch before travelling." },
  { group: "access", question: "Apakah aktivitas tetap berjalan saat hujan?", questionEn: "Do activities still run when it rains?", answer: "Keselamatan selalu diutamakan. Pemandu akan menilai kondisi jalur dan cuaca; jadwal dapat diubah atau dibatalkan bila situasi tidak aman.", answerEn: "Safety comes first. The guide will assess trail and weather conditions; plans may change if conditions are unsafe." },
  { group: "stay", question: "Kapan waktu check-in dan check-out?", questionEn: "What are the check-in and check-out times?", answer: "Waktu standar check-in adalah pukul 14.00 dan check-out pukul 12.00. Permintaan khusus dapat disampaikan saat mengirim inquiry.", answerEn: "Standard check-in is from 2 pm and check-out is by noon. Share special requests when you send your enquiry." },
  { group: "stay", question: "Apakah saya boleh membawa anak?", questionEn: "Can I bring children?", answer: "Anak-anak dipersilakan dengan pengawasan orang dewasa. Periksa batas usia aktivitas sebelum mendaftar.", answerEn: "Children are welcome with adult supervision. Please check the minimum age for each activity before booking." },
];

const translations = {
  id: {
    navHome: "Beranda", navActivities: "Aktivitas", navRooms: "Homestay", navGallery: "Galeri", navJournal: "Jurnal", navAbout: "Tentang", faqShort: "FAQ", contactShort: "Kontak & booking", skipMain: "Lewati ke konten",
    bookNow: "Pesan sekarang", footerIntro: "Tempat sederhana untuk kembali dekat dengan alam, dan dekat dengan diri sendiri.",
    explore: "Jelajahi", help: "Bantuan", privacy: "Privasi", newsletterTitle: "Surat dari alam", newsletterText: "Cerita dan kabar baru, sesekali di kotak masukmu.",
    newsletterPlaceholder: "Alamat email", rights: "Dibuat dengan rasa syukur.", locationLabel: "Indonesia, dengan sepenuh hati",
    cookieTitle: "Sedikit cookie?", cookieText: "Kami memakai cookie esensial untuk menjalankan situs ini. Analitik hanya akan diaktifkan dengan izinmu.",
    cookieReject: "Hanya esensial", cookieAccept: "Setuju",     heroEyebrow: "Menginap · Menjelajah · Menyatu", heroSideNote: "Pelankan langkah · dekat dengan alam",
    heroTitle: "Pulang ke", heroAccent: "alam.", heroCopy: "Bangun bersama udara segar, jelajahi jalur yang jarang dilewati, dan temukan istirahat yang terasa seperti di rumah.",
    heroPrimary: "Temukan penginapan", heroSecondary: "Jelajahi aktivitas", checkIn: "Check-in", checkOut: "Check-out",
    guests: "Tamu",
    videoLabel: "CERITA RIMBA NUSA", videoTitle: "Dengarkan alam memanggil.", videoDescription: "Sejenak menjauh dari riuh, temukan tenang di antara hijaunya pepohonan.", videoPlay: "Putar video suasana alam", videoCredit: "Video demo CC0 · Mozilla Developer Network", videoClose: "Tutup video", videoSource: "Video bunga sebagai konten contoh", videoManualPlay: "Jika video tidak mulai otomatis, tekan tombol putar.",
    introTag: "Sedikit lebih dekat", introTitle: "Bukan sekadar tempat untuk singgah.", introCopy: "Di antara hijau pepohonan dan ritme hidup yang lebih pelan, kami mengundangmu menikmati alam dengan cara yang sederhana: menginap dengan nyaman, berjalan bersama warga, dan pulang membawa cerita.",
    introPoint1: "Pemandu dari sekitar", introPoint2: "Rasa lokal, dibuat dekat", introPoint3: "Jalur dengan tempo santai", introPoint4: "Ruang untuk beristirahat",
    discoverStory: "Kenali cerita kami", activitiesTag: "Keluar, hirup udara", featuredActivities: "Alam punya banyak cara untuk menyapa.", seeActivities: "Lihat semua aktivitas",
    roomsTag: "Beristirahat dengan tenang", featuredRooms: "Ruang yang terasa seperti milikmu.", seeRooms: "Lihat semua kamar", from: "Mulai dari", perNight: "/ malam", perPerson: "/ orang",
    storyTag: "Lebih dari sekadar destinasi", storyTitle: "Tempat kecil, cerita yang tumbuh bersama.", storyCopy: "Rimba Nusa dibangun dengan keyakinan sederhana: perjalanan akan terasa lebih berarti ketika kita mengenal tempat dan orang-orangnya. Kami terus belajar menjaga ruang ini, berbagi kesempatan dengan warga, dan menyambut setiap tamu dengan hangat.",
    storyLink: "Baca tentang kami",     valuesTag: "Cara kami menyambut", valuesTitle: "Hal-hal sederhana yang kami jaga.", value1: "Menjaga alam", value1Text: "Melangkah ringan dan menghormati ruang hidup sekitar.", value2: "Tumbuh bersama", value2Text: "Pengalaman dipandu dan dibagikan bersama warga lokal.", value3: "Ruang untuk semua", value3Text: "Menyambut keluarga, teman, dan perjalanan sendiri.", value4: "Sederhana, sepenuh hati", value4Text: "Hal-hal kecil disiapkan agar tinggal terasa nyaman.",
    guestTag: "Catatan perjalanan", guestTitle: "Cerita yang baik layak datang dari pengalaman nyata.", noReviews: "Kami belum menampilkan testimoni. Cerita tamu akan hadir di sini setelah mendapat izin mereka.", guestNote: "Setiap ulasan hanya akan dipublikasikan dengan persetujuan tamu.",
    galleryTag: "Potongan suasana", galleryTitle: "Lihat lebih dekat kehidupan di sini.", seeGallery: "Jelajahi galeri", journalTag: "Catatan dari sekitar", journalTitle: "Cerita kecil untuk perjalanan berikutnya.", seeJournal: "Baca semua cerita",
    finalTag: "Perjalanan dimulai dari sini", finalTitle: "Sedikit waktu di alam bisa mengubah banyak hal.", finalCopy: "Pilih tanggal, ajak orang tersayang, dan biarkan kami membantu merencanakan sisanya.",
    exploreTitle: "Temukan pengalaman yang cocok.", activitiesIntro: "Pilih cara yang paling terasa pas untuk mengenal alam dan kehidupan sekitar.",
    stayTitle: "Istirahat yang terasa lebih dekat.", roomsIntro: "Pilih ruang yang sesuai dengan perjalananmu. Harga merupakan contoh dan perlu dikonfirmasi langsung oleh pengelola.",
    all: "Semua", filterActivity: "Kategori aktivitas", filterRoom: "Kapasitas kamar", anyCapacity: "Semua kapasitas", sortPrice: "Urutkan harga", priceLow: "Harga terendah", priceHigh: "Harga tertinggi", maxPrice: "Batas harga", anyPrice: "Semua harga", amenityFilter: "Pilih fasilitas", hotWater: "Air panas", breakfast: "Sarapan", livingSpace: "Ruang keluarga", shown: "pengalaman ditemukan",
    galleryPageTitle: "Momen, dalam cahaya yang berbeda.", galleryPageIntro: "Ruang, jalur, dan hal-hal kecil yang membuat perjalanan terasa istimewa.", filterGallery: "Kategori galeri",
    journalPageTitle: "Cerita untuk dibawa pulang.", journalPageIntro: "Panduan ringan, catatan budaya, dan inspirasi untuk perjalanan yang lebih dekat dengan alam.",
    aboutTitle: "Perjalanan yang tumbuh dari rasa memiliki.", aboutIntro: "Rimba Nusa adalah ruang untuk berhenti sejenak, saling mengenal, dan merawat hubungan dengan alam maupun komunitas di sekitarnya.",
    aboutStoryTitle: "Kami percaya perjalanan terbaik punya ruang untuk terhubung.", aboutStory: "Tempat ini dirancang untuk mereka yang ingin melihat lebih dari sekadar pemandangan. Kami menyediakan penginapan sederhana dan aktivitas yang dipandu warga lokal, dengan waktu untuk benar-benar hadir di sekitar. Cerita tentang pendiri dan sejarah properti akan ditambahkan setelah dikonfirmasi oleh pengelola.",
    faqTitle: "Pertanyaan yang sering ditanyakan", faqIntro: "Belum menemukan yang kamu cari? Kirimkan pesan dan kami akan membantu.",
    faqGroupBooking: "Pemesanan", faqGroupAccess: "Akses & aktivitas", faqGroupStay: "Kenyamanan menginap",
    contactTitle: "Mari rencanakan waktu di alam.", contactShort: "Kontak & booking", contactIntro: "Ceritakan tanggal dan rencana perjalananmu. Pengelola akan membantu mengonfirmasi pilihan yang tersedia.",
    contactInfo: "Informasi pengelola", contactEmail: "Email", contactPhone: "WhatsApp", contactLocation: "Lokasi", contactLocationText: "Alamat dan petunjuk arah akan dikonfirmasi langsung oleh pengelola sebelum kunjungan.",
    contactHours: "Waktu respons", contactHoursText: "Setiap hari · 08.00–18.00 WIB", formTitle: "Kirim permintaan", formIntro: "Isi detail perjalananmu. Pengiriman dilakukan melalui WhatsApp atau email setelah pengelola dikonfigurasi.",
    fullName: "Nama lengkap", emailLabel: "Email", phoneLabel: "WhatsApp", interestLabel: "Saya tertarik dengan", interestStay: "Homestay", interestActivity: "Aktivitas", interestBoth: "Keduanya",
    dateLabel: "Tanggal menginap / aktivitas", guestsLabel: "Jumlah tamu", roomLabel: "Tipe kamar", chooseRoom: "Pilih tipe kamar", messageLabel: "Pesan tambahan", sendRequest: "Kirim permintaan",
    formPrivacy: "Data hanya digunakan untuk menindaklanjuti permintaan. Jangan kirim informasi kartu pembayaran.", mapLabel: "Lihat petunjuk arah", mapText: "Lokasi contoh untuk desain ini perlu diganti dengan alamat properti yang sebenarnya.",
    bookingPolicy: "Informasi sebelum memesan", bookingPolicyText: "Permintaan tanggal belum menjadi booking terkonfirmasi. Pengelola akan mengonfirmasi ketersediaan dan detail pembayaran secara langsung.",
    depositPolicy: "Pembayaran", depositPolicyText: "Tidak ada pembayaran yang diproses di website ini. Ikuti instruksi pembayaran setelah pengelola mengonfirmasi pemesanan.",
    cancelPolicy: "Perubahan & pembatalan", cancelPolicyText: "Kebijakan perubahan atau pembatalan akan diinformasikan saat konfirmasi booking.",
    privacyTitle: "Privasi dan penggunaan data", privacyIntro: "Kami hanya meminta informasi yang diperlukan untuk menindaklanjuti pertanyaan atau permintaan booking.",
    privacyBody: "Pada versi statis ini, data formulir tidak disimpan di server. Data disiapkan sebagai pesan yang dapat dikirim melalui WhatsApp atau email setelah kontak resmi pengelola dikonfigurasi. Analitik non-esensial tidak dijalankan secara bawaan. Perbarui informasi ini sesuai layanan yang digunakan sebelum website dipublikasikan.",
    readArticle: "Baca cerita", relatedActivities: "Pengalaman lain yang mungkin kamu suka", otherRooms: "Ruang lain untuk dipilih", itinerary: "Rangkaian perjalanan",
    included: "Termasuk", excluded: "Belum termasuk", preparation: "Yang perlu disiapkan", roomDetails: "Tentang ruang ini", amenities: "Fasilitas", houseRules: "Aturan menginap",
    roomCapacity: "Kapasitas", roomSize: "Luas", roomBed: "Tempat tidur", contactToBook: "Tanya ketersediaan", contactAbout: "Tanyakan aktivitas ini",
    season: "Musim terbaik", distance: "Jarak", difficulty: "Tingkat kesulitan", minimumAge: "Usia minimum", activityFaq: "Sebelum berangkat",
    emailConfigured: "Permintaanmu siap. Email pengelola belum dikonfigurasi; silakan hubungi pengelola secara langsung.",
    whatsappConfigured: "Nomor WhatsApp pengelola belum dikonfigurasi. Silakan hubungi pengelola secara langsung.",
    requestPrepared: "Permintaanmu sudah disiapkan. Pilih WhatsApp atau email untuk mengirimkannya.",
    newsletterSuccess: "Terima kasih! Sambungkan newsletter ke layanan pilihan pengelola sebelum mengumpulkan alamat email.",
    invalidDate: "Tanggal check-out harus setelah tanggal check-in.",
    ariaWhatsApp: "Hubungi kami untuk pemesanan", newsletterSubmit: "Daftar newsletter",
    notFoundTitle: "Halaman tidak ditemukan", backHome: "Kembali ke beranda", close: "Tutup",
  },
  en: {
    navHome: "Home", navActivities: "Activities", navRooms: "Stay", navGallery: "Gallery", navJournal: "Journal", navAbout: "Our story", faqShort: "FAQ", contactShort: "Contact & booking", skipMain: "Skip to content",
    bookNow: "Book your stay", footerIntro: "A simple place to feel a little closer to nature, and to yourself.",
    explore: "Explore", help: "Need help?", privacy: "Privacy", newsletterTitle: "A note from nature", newsletterText: "Stories and little updates, now and then.",
    newsletterPlaceholder: "Your email address", rights: "Made with gratitude.", locationLabel: "Indonesia, with heart",
    cookieTitle: "A little cookie?", cookieText: "We use essential cookies to run this site. Analytics will only be enabled with your permission.",
    cookieReject: "Essential only", cookieAccept: "Allow all",     heroEyebrow: "Stay · Wander · Belong", heroSideNote: "Slow down · find your way back",
    heroTitle: "Come back to", heroAccent: "nature.", heroCopy: "Wake up to fresh air, wander quiet trails, and find a kind of rest that feels like home.",
    heroPrimary: "Find your stay", heroSecondary: "Explore activities", checkIn: "Check-in", checkOut: "Check-out",
    guests: "Guests",
    videoLabel: "A RIMBA NUSA STORY", videoTitle: "Let nature find you.", videoDescription: "Step away from the noise and find a little stillness among the trees.", videoPlay: "Play the nature video", videoCredit: "CC0 demo video · Mozilla Developer Network", videoClose: "Close video", videoSource: "Flower footage shown as placeholder content", videoManualPlay: "If the video doesn't start automatically, press play.",
    introTag: "A little closer", introTitle: "More than a place to stay.", introCopy: "Between the green of the trees and a slower rhythm of life, we invite you to experience nature simply: sleep well, walk with local people, and leave with a story.",
    introPoint1: "Local guides", introPoint2: "Locally made flavours", introPoint3: "Unhurried trails", introPoint4: "Room to rest",
    discoverStory: "Get to know us", activitiesTag: "Step outside, breathe in", featuredActivities: "Nature has many ways of saying hello.", seeActivities: "Explore all activities",
    roomsTag: "Rest easy", featuredRooms: "A space that feels like yours.", seeRooms: "Explore all rooms", from: "From", perNight: "/ night", perPerson: "/ person",
    storyTag: "More than a destination", storyTitle: "A small place, growing stories.", storyCopy: "Rimba Nusa was built on a simple belief: travel feels more meaningful when we get to know a place and its people. We keep learning how to care for this space, share opportunities with the community, and welcome each guest with warmth.",
    storyLink: "Read our story",     valuesTag: "The way we welcome you", valuesTitle: "Small things we care about.", value1: "Care for nature", value1Text: "Tread lightly and respect the places around us.", value2: "Grow together", value2Text: "Experiences guided and shared with local people.", value3: "Room for everyone", value3Text: "A warm welcome for families, friends, and solo travellers.", value4: "Simple, wholehearted", value4Text: "Thoughtful details make a stay feel easy.",
    guestTag: "Travel notes", guestTitle: "Good stories deserve to come from real experiences.", noReviews: "We haven't published guest reviews yet. Guest stories will appear here with their permission.", guestNote: "Reviews are only published with each guest's permission.",
    galleryTag: "A glimpse of the feeling", galleryTitle: "Take a closer look at life here.", seeGallery: "Explore the gallery", journalTag: "Notes from nearby", journalTitle: "Little stories for your next journey.", seeJournal: "Read all stories",
    finalTag: "Your journey starts here", finalTitle: "A little time in nature can change a lot.", finalCopy: "Choose your dates, bring someone you love, and let us help with the rest.",
    exploreTitle: "Find an experience that feels right.", activitiesIntro: "Choose your own way to get to know nature and life around here.",
    stayTitle: "A gentler place to rest.", roomsIntro: "Find a space that suits your trip. Prices are illustrative and must be confirmed with the host.",
    all: "All", filterActivity: "Activity category", filterRoom: "Room capacity", anyCapacity: "Any capacity", sortPrice: "Sort by price", priceLow: "Lowest price", priceHigh: "Highest price", maxPrice: "Price limit", anyPrice: "Any price", amenityFilter: "Choose an amenity", hotWater: "Hot shower", breakfast: "Breakfast", livingSpace: "Living room", shown: "experiences found",
    galleryPageTitle: "Moments in a different light.", galleryPageIntro: "Spaces, paths, and little things that make a journey special.", filterGallery: "Gallery category",
    journalPageTitle: "Stories to take with you.", journalPageIntro: "Gentle guides, local culture, and ideas for a more nature-connected journey.",
    aboutTitle: "A journey rooted in belonging.", aboutIntro: "Rimba Nusa is a place to pause, get to know one another, and care for our relationship with nature and the community around us.",
    aboutStoryTitle: "We believe the best journeys leave room to connect.", aboutStory: "This place is for people who want to see more than a view. We offer a simple stay and experiences guided by local people, with time to be truly present. The host's story and property history will be added once confirmed.",
    faqTitle: "Frequently asked questions", faqIntro: "Didn't find what you're looking for? Send us a note and we'll be happy to help.",
    faqGroupBooking: "Booking", faqGroupAccess: "Getting here & activities", faqGroupStay: "Your stay",
    contactTitle: "Let's plan some time in nature.", contactShort: "Contact & booking", contactIntro: "Tell us your dates and travel plans. The host will help confirm available options.",
    contactInfo: "Host information", contactEmail: "Email", contactPhone: "WhatsApp", contactLocation: "Location", contactLocationText: "The host will confirm the address and directions before your visit.",
    contactHours: "Response hours", contactHoursText: "Daily · 8 am–6 pm WIB", formTitle: "Send an enquiry", formIntro: "Share a few trip details. Enquiries are sent by WhatsApp or email once the host's contact details are configured.",
    fullName: "Full name", emailLabel: "Email", phoneLabel: "WhatsApp", interestLabel: "I'm interested in", interestStay: "A stay", interestActivity: "An activity", interestBoth: "Both",
    dateLabel: "Stay / activity dates", guestsLabel: "Number of guests", roomLabel: "Room type", chooseRoom: "Choose a room", messageLabel: "Anything else?", sendRequest: "Send enquiry",
    formPrivacy: "Your details are only used to follow up on your enquiry. Please don't send payment card information.", mapLabel: "Get directions", mapText: "The sample location in this design must be replaced with the property's real address.",
    bookingPolicy: "Before you book", bookingPolicyText: "A date enquiry is not a confirmed booking. The host will confirm availability and payment details directly.",
    depositPolicy: "Payment", depositPolicyText: "No payment is processed on this website. Follow payment instructions after the host confirms your booking.",
    cancelPolicy: "Changes & cancellation", cancelPolicyText: "Change and cancellation terms will be shared when your booking is confirmed.",
    privacyTitle: "Privacy and how we use your data", privacyIntro: "We only ask for the information needed to follow up on your question or booking enquiry.",
    privacyBody: "This static version does not store form data on a server. Details are prepared as a message to send by WhatsApp or email once the host's official contact information is configured. Non-essential analytics are not enabled by default. Update this notice for the services in use before publishing.",
    readArticle: "Read the story", relatedActivities: "More experiences you might like", otherRooms: "More spaces to choose from", itinerary: "Your itinerary",
    included: "Included", excluded: "Not included", preparation: "What to bring", roomDetails: "About this space", amenities: "Amenities", houseRules: "House rules",
    roomCapacity: "Sleeps", roomSize: "Size", roomBed: "Beds", contactToBook: "Ask about availability", contactAbout: "Ask about this activity",
    season: "Best season", distance: "Distance", difficulty: "Difficulty", minimumAge: "Minimum age", activityFaq: "Before you go",
    emailConfigured: "Your enquiry is ready. The host's email has not been configured; please contact the host directly.",
    whatsappConfigured: "The host's WhatsApp number has not been configured. Please contact the host directly.",
    requestPrepared: "Your enquiry is ready. Choose WhatsApp or email to send it.",
    newsletterSuccess: "Thank you! Connect the newsletter to your preferred service before collecting email addresses.",
    invalidDate: "Check-out must be after check-in.",
    ariaWhatsApp: "Contact us about booking", newsletterSubmit: "Subscribe to the newsletter",
    notFoundTitle: "Page not found", backHome: "Back to home", close: "Close",
  },
};

let language = localStorage.getItem("rimba-language") || "id";
let galleryFilter = "Semua";
let lightboxIndex = 0;
let lightboxItems = [];

const t = (key) => translations[language][key] || translations.id[key] || key;
const isEnglish = () => language === "en";
const localized = (item, key) => item[`${key}${isEnglish() ? "En" : ""}`] || item[key];
const formatPrice = (value) => new Intl.NumberFormat(isEnglish() ? "en-US" : "id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(value);
const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
const route = () => decodeURIComponent(location.hash.replace(/^#/, "") || "/");
const main = document.querySelector("#main");

function setLanguage(next) {
  language = next;
  localStorage.setItem("rimba-language", next);
  document.documentElement.lang = next;
  document.querySelector(".language-switch").textContent = next === "id" ? "EN" : "ID";
  document.querySelector(".language-switch").setAttribute("aria-label", next === "id" ? "Switch language to English" : "Ganti bahasa ke Indonesia");
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const value = t(element.dataset.copy);
    if (element.matches("input")) element.placeholder = value;
    else element.textContent = value;
  });
  const navKeys = ["navHome", "navActivities", "navRooms", "navGallery", "navJournal", "navAbout"];
  document.querySelectorAll(".primary-nav a").forEach((link, index) => {
    link.textContent = t(navKeys[index]);
  });
  document.querySelector(".header-cta").innerHTML = `${t("bookNow")} <span aria-hidden="true">↗</span>`;
  document.querySelector("#newsletter-email").placeholder = t("newsletterPlaceholder");
  document.querySelector("#newsletter-form button").setAttribute("aria-label", t("newsletterSubmit"));
  const whatsappFloat = document.querySelector(".whatsapp-float");
  const intro = isEnglish()
    ? "Hello Rimba Nusa, I would like to ask about a booking."
    : "Halo Rimba Nusa, saya ingin menanyakan pemesanan.";
  whatsappFloat.setAttribute("aria-label", t("ariaWhatsApp"));
  whatsappFloat.setAttribute("href", `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(intro)}`);
  whatsappFloat.setAttribute("target", "_blank");
  whatsappFloat.setAttribute("rel", "noopener noreferrer");
  render();
}

function img(src, alt, className = "", loading = "lazy") {
  return `<img class="${className}" src="${src}" alt="${escapeHTML(alt)}" loading="${loading}" decoding="async">`;
}

function pageHero(title, description, photo, alt, tag = "") {
  return `<section class="page-hero">${img(photo, alt, "", "eager")}<div>
    <div class="breadcrumb"><a href="#/" data-route="/">${t("navHome")}</a><span aria-hidden="true">/</span><span>${escapeHTML(tag || title)}</span></div>
    <h1>${title}</h1><p>${description}</p></div></section>`;
}

function activityCard(item) {
  return `<article class="experience-card">
    <a class="card-image-link" href="#/aktivitas/${item.slug}" data-route="/aktivitas/${item.slug}" aria-label="${t("contactAbout")}: ${escapeHTML(localized(item, "title"))}">
      ${img(item.image, item.alt)}<span class="image-badge">${escapeHTML(localized(item, "category"))}</span><span class="card-arrow" aria-hidden="true">↗</span>
    </a>
    <div class="card-meta"><span>${escapeHTML(localized(item, "duration"))}</span><span>${escapeHTML(localized(item, "difficulty"))}</span></div>
    <a class="card-title" href="#/aktivitas/${item.slug}" data-route="/aktivitas/${item.slug}">${escapeHTML(localized(item, "title"))}</a>
    <p class="card-description">${escapeHTML(localized(item, "summary"))}</p>
    <span class="card-price">${t("from")} ${formatPrice(item.price)} <small>/ ${escapeHTML(localized(item, "priceUnit"))}</small></span>
  </article>`;
}

function roomCard(item) {
  return `<article class="room-card">
    <a class="card-image-link" href="#/kamar/${item.slug}" data-route="/kamar/${item.slug}" aria-label="${t("roomDetails")}: ${escapeHTML(localized(item, "title"))}">
      ${img(item.image, item.alt)}<span class="image-badge">${escapeHTML(localized(item, "label"))}</span><span class="card-arrow" aria-hidden="true">↗</span>
    </a>
    <div class="card-meta"><span>${escapeHTML(localized(item, "type"))}</span><span>${item.capacity} ${t("guests").toLowerCase()}</span></div>
    <a class="card-title" href="#/kamar/${item.slug}" data-route="/kamar/${item.slug}">${escapeHTML(localized(item, "title"))}</a>
    <p class="card-description">${escapeHTML(localized(item, "description"))}</p>
    <span class="card-price">${t("from")} ${formatPrice(item.price)} <small>${t("perNight")}</small></span>
  </article>`;
}

function articleCard(item) {
  return `<article class="article-card">
    <a class="card-image-link" href="#/jurnal/${item.slug}" data-route="/jurnal/${item.slug}" aria-label="${t("readArticle")}: ${escapeHTML(localized(item, "title"))}">
      ${img(item.image, item.alt)}<span class="card-arrow" aria-hidden="true">↗</span>
    </a>
    <div class="card-meta"><span>${escapeHTML(localized(item, "category"))}</span><span>${escapeHTML(localized(item, "read"))}</span></div>
    <a class="card-title" href="#/jurnal/${item.slug}" data-route="/jurnal/${item.slug}">${escapeHTML(localized(item, "title"))}</a>
    <p class="card-description">${escapeHTML(localized(item, "summary"))}</p>
  </article>`;
}

function sectionHeading(tag, title, copy, link = "", href = "") {
  return `<div class="section-heading"><div><span class="section-tag">${tag}</span><h2>${title}</h2>${copy ? `<p>${copy}</p>` : ""}</div>
    ${link ? `<a class="text-link" href="#${href}" data-route="${href}">${link}<span aria-hidden="true">↗</span></a>` : ""}</div>`;
}

function renderHome() {
  return `<section class="hero">
    ${img(image("photo-1448375240586-882707db888b", 1800), "Cahaya matahari pagi menembus hutan tropis", "hero-image", "eager")}
    <div class="hero-content"><span class="eyebrow">${t("heroEyebrow")}</span><h1>${t("heroTitle")} <span class="hero-title-accent">${t("heroAccent")}</span></h1>
      <p class="hero-copy">${t("heroCopy")}</p>
      <div class="hero-actions"><a class="button button-light" href="#/homestay" data-route="/homestay">${t("heroPrimary")} <span aria-hidden="true">↗</span></a>
        <a class="button button-outline" href="#/aktivitas" data-route="/aktivitas">${t("heroSecondary")}</a></div>
    </div>
    <button class="hero-feature" type="button" data-action="play-hero-video" aria-label="${t("videoPlay")}">
      <span class="hero-video-heading"><span class="hero-feature-label"><span class="hero-video-dot" aria-hidden="true"></span>${t("videoLabel")}</span>
        <strong>${t("videoTitle")}</strong><span>${t("videoDescription")}</span></span>
      <span class="hero-video-frame">${img(image("photo-1490750967868-88aa4486c946"), isEnglish() ? "Colorful flowers in a garden" : "Bunga berwarna-warni di taman")}
        <span class="hero-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.8a1 1 0 0 1 1.5-.86l9.1 5.2a1 1 0 0 1 0 1.72l-9.1 5.2A1 1 0 0 1 8 16.2z"/></svg></span>
      </span>
    </button>
  </section>
  <section class="section section-paper">
    <div class="intro-grid"><div class="intro-photo-wrap">${img(image("photo-1470770841072-f978cf4d019e"), "Perbukitan hijau dan danau yang tenang", "intro-photo")}</div>
      <div class="intro-copy"><span class="section-tag">${t("introTag")}</span><h2>${t("introTitle")}</h2><p>${t("introCopy")}</p>
        <div class="intro-points"><span class="intro-point"><span>✳</span>${t("introPoint1")}</span><span class="intro-point"><span>✳</span>${t("introPoint2")}</span><span class="intro-point"><span>✳</span>${t("introPoint3")}</span><span class="intro-point"><span>✳</span>${t("introPoint4")}</span></div>
        <a class="text-link" href="#/tentang" data-route="/tentang">${t("discoverStory")} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
  <section class="section section-soft">
    ${sectionHeading(t("activitiesTag"), t("featuredActivities"), "", t("seeActivities"), "/aktivitas")}
    <div class="card-grid">${activities.filter((item) => item.featured).map(activityCard).join("")}</div>
  </section>
  <section class="section section-deep">
    ${sectionHeading(t("valuesTag"), t("valuesTitle"), "", "", "")}
    <div class="values-strip">
      <div class="value-item"><span class="value-icon">✳</span><div><strong>${t("value1")}</strong><p>${t("value1Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">⌁</span><div><strong>${t("value2")}</strong><p>${t("value2Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">⌂</span><div><strong>${t("value3")}</strong><p>${t("value3Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">♡</span><div><strong>${t("value4")}</strong><p>${t("value4Text")}</p></div></div>
    </div>
  </section>
  <section class="section section-paper">
    ${sectionHeading(t("roomsTag"), t("featuredRooms"), "", t("seeRooms"), "/homestay")}
    <div class="card-grid card-grid-four">${rooms.filter((item) => item.featured).map(roomCard).join("")}</div>
  </section>
  <section class="section section-deep section-tight">
    <div class="testimonial-empty"><span class="section-tag">${t("guestTag")}</span><span class="quote-mark" aria-hidden="true">“</span><p>${t("noReviews")}</p><span>${t("guestNote")}</span></div>
  </section>
  <section class="section section-paper">
    ${sectionHeading(t("galleryTag"), t("galleryTitle"), "", t("seeGallery"), "/galeri")}
    <div class="gallery-preview">${galleryItems.slice(0, 3).map((item, index) => `<button type="button" class="gallery-open" data-index="${index}" aria-label="${escapeHTML(isEnglish() ? item.captionEn : item.caption)}">${img(item.src, isEnglish() ? item.altEn : item.alt)}</button>`).join("")}
      <button type="button" class="gallery-open" data-index="3" aria-label="${escapeHTML(isEnglish() ? galleryItems[3].captionEn : galleryItems[3].caption)}">${img(galleryItems[3].src, isEnglish() ? galleryItems[3].altEn : galleryItems[3].alt)}</button>
      <a class="gallery-more" href="#/galeri" data-route="/galeri">${img(galleryItems[4].src, "", "")}<span>+${galleryItems.length - 4} ${isEnglish() ? "moments" : "momen"} ↗</span></a>
    </div>
  </section>
  <section class="section section-soft">
    ${sectionHeading(t("journalTag"), t("journalTitle"), "", t("seeJournal"), "/jurnal")}
    <div class="card-grid">${articles.map(articleCard).join("")}</div>
  </section>
  <section class="cta-panel"><div><span class="section-tag">${t("finalTag")}</span><h2>${t("finalTitle")}</h2><p>${t("finalCopy")}</p></div>
    <a class="button button-light" href="#/kontak" data-route="/kontak">${t("bookNow")} <span aria-hidden="true">↗</span></a></section>`;
}

function renderActivities() {
  const categories = [...new Set(activities.map((item) => localized(item, "category")))];
  return `${pageHero(t("exploreTitle"), t("activitiesIntro"), image("photo-1551632811-561732d1e306", 1500), "Wisatawan menjelajahi jalur alam", t("navActivities"))}
    <section class="section section-paper"><div class="filter-bar" role="group" aria-label="${t("filterActivity")}">
      <button class="filter-chip" type="button" data-filter="activity" data-value="all" aria-pressed="true">${t("all")}</button>
      ${categories.map((category) => `<button class="filter-chip" type="button" data-filter="activity" data-value="${escapeHTML(category)}" aria-pressed="false">${escapeHTML(category)}</button>`).join("")}
    </div><p class="results-count" id="activity-count" aria-live="polite"></p><div class="card-grid" id="activity-grid">${activities.map(activityCard).join("")}</div></section>
    <section class="cta-panel"><div><span class="section-tag">${t("finalTag")}</span><h2>${t("finalTitle")}</h2><p>${t("finalCopy")}</p></div><a class="button button-light" href="#/kontak" data-route="/kontak">${t("contactAbout")} <span aria-hidden="true">↗</span></a></section>`;
}

function renderRooms() {
  return `${pageHero(t("stayTitle"), t("roomsIntro"), image("photo-1449158743715-0a90ebb6d2d8", 1500), "Penginapan kecil di antara pohon hijau", t("navRooms"))}
    <section class="section section-paper"><div class="filter-bar">
      <label class="sr-only" for="capacity-filter">${t("filterRoom")}</label><select class="filter-select" id="capacity-filter"><option value="0">${t("anyCapacity")}</option><option value="2">2+ ${t("guests").toLowerCase()}</option><option value="4">4+ ${t("guests").toLowerCase()}</option><option value="6">6+ ${t("guests").toLowerCase()}</option></select>
      <label class="sr-only" for="room-max-price">${t("maxPrice")}</label><select class="filter-select" id="room-max-price"><option value="0">${t("anyPrice")}</option><option value="800000">${isEnglish() ? "Up to IDR 800,000" : "Sampai Rp 800.000"}</option><option value="1000000">${isEnglish() ? "Up to IDR 1,000,000" : "Sampai Rp 1.000.000"}</option></select>
      <label class="sr-only" for="room-amenity">${t("amenityFilter")}</label><select class="filter-select" id="room-amenity"><option value="">${t("amenityFilter")}</option><option value="hot">${t("hotWater")}</option><option value="breakfast">${t("breakfast")}</option><option value="living">${t("livingSpace")}</option></select>
      <label class="sr-only" for="room-sort">${t("sortPrice")}</label><select class="filter-select" id="room-sort"><option value="default">${t("sortPrice")}</option><option value="asc">${t("priceLow")}</option><option value="desc">${t("priceHigh")}</option></select>
    </div><p class="results-count" id="room-count" aria-live="polite"></p><div class="card-grid card-grid-four" id="room-grid">${rooms.map(roomCard).join("")}</div></section>
    <section class="section section-soft"><div class="policy-grid">
      <article class="policy-item"><strong>${t("bookingPolicy")}</strong><p>${t("bookingPolicyText")}</p></article>
      <article class="policy-item"><strong>${t("depositPolicy")}</strong><p>${t("depositPolicyText")}</p></article>
      <article class="policy-item"><strong>${t("cancelPolicy")}</strong><p>${t("cancelPolicyText")}</p></article>
    </div></section>`;
}

function renderGallery() {
  const categories = [t("all"), ...new Set(galleryItems.map((item) => localized(item, "category")))];
  if (!categories.includes(galleryFilter)) galleryFilter = t("all");
  const visible = galleryFilter === t("all")
    ? galleryItems
    : galleryItems.filter((item) => localized(item, "category") === galleryFilter);
  return `${pageHero(t("galleryPageTitle"), t("galleryPageIntro"), image("photo-1448375240586-882707db888b", 1500), "Hutan hijau sebagai latar galeri alam", t("navGallery"))}
    <section class="section section-paper"><div class="filter-bar" role="group" aria-label="${t("filterGallery")}">
      ${categories.map((category) => `<button class="filter-chip" type="button" data-filter="gallery" data-value="${escapeHTML(category)}" aria-pressed="${category === galleryFilter}">${escapeHTML(category)}</button>`).join("")}
    </div><div class="gallery-grid">${visible.map((item) => {
      const index = galleryItems.indexOf(item);
      return `<button type="button" class="gallery-open" data-index="${index}" aria-label="${escapeHTML(isEnglish() ? item.captionEn : item.caption)}">${img(item.src, isEnglish() ? item.altEn : item.alt)}<span>${escapeHTML(isEnglish() ? item.captionEn : item.caption)}</span></button>`;
    }).join("")}</div></section><div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="${t("galleryPageTitle")}">
      <button type="button" class="lightbox-close" aria-label="${t("close")}">×</button><button type="button" class="lightbox-prev" aria-label="${isEnglish() ? "Previous image" : "Foto sebelumnya"}">‹</button>
      <img src="" alt=""><button type="button" class="lightbox-next" aria-label="${isEnglish() ? "Next image" : "Foto berikutnya"}">›</button><span class="lightbox-caption"></span></div>`;
}

function renderJournal() {
  return `${pageHero(t("journalPageTitle"), t("journalPageIntro"), image("photo-1470770841072-f978cf4d019e", 1500), "Pemandangan hijau untuk inspirasi perjalanan", t("navJournal"))}
    <section class="section section-paper"><div class="card-grid">${articles.map(articleCard).join("")}</div></section>`;
}

function renderAbout() {
  return `${pageHero(t("aboutTitle"), t("aboutIntro"), image("photo-1448375240586-882707db888b", 1500), "Hutan yang tumbuh di sekitar Rimba Nusa", t("navAbout"))}
    <section class="section section-paper"><div class="split-story"><div>${img(image("photo-1470770841072-f978cf4d019e"), "Bentang alam hijau dengan air yang tenang")}</div>
      <div><span class="section-tag">${t("storyTag")}</span><h2>${t("aboutStoryTitle")}</h2><p>${t("aboutStory")}</p>
      <div class="intro-points"><span class="intro-point"><span>✳</span>${t("introPoint1")}</span><span class="intro-point"><span>✳</span>${t("introPoint3")}</span></div></div></div></section>
    <section class="section section-deep"><div class="values-strip">
      <div class="value-item"><span class="value-icon">✳</span><div><strong>${t("value1")}</strong><p>${t("value1Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">⌁</span><div><strong>${t("value2")}</strong><p>${t("value2Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">⌂</span><div><strong>${t("value3")}</strong><p>${t("value3Text")}</p></div></div>
      <div class="value-item"><span class="value-icon">♡</span><div><strong>${t("value4")}</strong><p>${t("value4Text")}</p></div></div>
    </div></section><section class="cta-panel"><div><span class="section-tag">${t("finalTag")}</span><h2>${t("finalTitle")}</h2></div><a class="button button-light" href="#/kontak" data-route="/kontak">${t("bookNow")} ↗</a></section>`;
}

function renderFaq() {
  const groups = [
    ["booking", t("faqGroupBooking")],
    ["access", t("faqGroupAccess")],
    ["stay", t("faqGroupStay")],
  ];
  return `${pageHero(t("faqTitle"), t("faqIntro"), image("photo-1470770841072-f978cf4d019e", 1500), "Lanskap perbukitan di sekitar homestay", t("help"))}
    <section class="section section-paper"><div class="faq-layout"><div class="faq-intro"><span class="section-tag">${t("help")}</span><h2>${t("faqTitle")}</h2><p>${t("faqIntro")}</p><a class="text-link" href="#/kontak" data-route="/kontak">${t("navContact") || (isEnglish() ? "Contact the host" : "Hubungi pengelola")} ↗</a></div>
      <div>${groups.map(([group, title]) => `<section aria-label="${title}"><h3 class="faq-group-title">${title}</h3>${faqs.filter((faq) => faq.group === group).map((faq, index) => `<article class="faq-item">
        <button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-${group}-${index}"><span>${escapeHTML(isEnglish() ? faq.questionEn : faq.question)}</span><span aria-hidden="true">+</span></button>
        <div class="faq-answer" id="faq-${group}-${index}" hidden>${escapeHTML(isEnglish() ? faq.answerEn : faq.answer)}</div></article>`).join("")}</section>`).join("")}</div></div></section>`;
}

function contactForm(initial = {}) {
  const selectedRoom = initial.room || "";
  const roomOptions = rooms.map((room) => `<option value="${room.slug}" ${selectedRoom === room.slug ? "selected" : ""}>${escapeHTML(localized(room, "title"))}</option>`).join("");
  return `<section class="form-card"><h2>${t("formTitle")}</h2><p>${t("formIntro")}</p>
    <form id="contact-form"><input type="hidden" name="checkin" value="${escapeHTML(initial.checkin || "")}"><input type="hidden" name="checkout" value="${escapeHTML(initial.checkout || "")}">
      <input type="hidden" name="activity" value="${escapeHTML(initial.activity || "")}">
      <div class="form-grid">
        <label class="field"><span>${t("fullName")} *</span><input name="name" autocomplete="name" required maxlength="100"></label>
        <label class="field"><span>${t("emailLabel")} *</span><input name="email" type="email" autocomplete="email" required maxlength="160"></label>
        <label class="field"><span>${t("phoneLabel")}</span><input name="phone" type="tel" autocomplete="tel" maxlength="32"></label>
        <label class="field"><span>${t("interestLabel")}</span><select name="interest">
          <option value="homestay">${t("interestStay")}</option><option value="activity" ${initial.activity ? "selected" : ""}>${t("interestActivity")}</option><option value="both">${t("interestBoth")}</option></select></label>
        <label class="field"><span>${t("dateLabel")}</span><input name="dates" type="text" value="${escapeHTML(initial.checkin ? `${initial.checkin}${initial.checkout ? ` – ${initial.checkout}` : ""}` : "")}" placeholder="${isEnglish() ? "e.g. 12–14 June" : "cth. 12–14 Juni"}" maxlength="80"></label>
        <label class="field"><span>${t("guestsLabel")}</span><select name="guests">${[1, 2, 3, 4, 5, 6].map((number) => `<option value="${number}" ${Number(initial.guests || 2) === number ? "selected" : ""}>${number}${number === 6 ? "+" : ""}</option>`).join("")}</select></label>
        <label class="field field-full"><span>${t("roomLabel")}</span><select name="room"><option value="">${t("chooseRoom")}</option>${roomOptions}</select></label>
        <label class="field field-full"><span>${t("messageLabel")}</span><textarea name="message" maxlength="1200"></textarea></label>
        <span class="honeypot" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></span>
      </div><button class="button button-dark form-submit" type="submit">${t("sendRequest")} <span aria-hidden="true">↗</span></button>
      <p class="form-consent">${t("formPrivacy")}</p><p class="form-status" role="status" aria-live="polite"></p></form></section>`;
}

function renderContact() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const initial = {
    checkin: params.get("checkin") || "",
    checkout: params.get("checkout") || "",
    guests: params.get("guests") || "2",
    room: params.get("room") || "",
    activity: params.get("activity") || "",
  };
  return `${pageHero(t("contactTitle"), t("contactIntro"), image("photo-1448375240586-882707db888b", 1500), "Pepohonan hijau di sekitar tempat menginap", t("navRooms"))}
    <section class="section section-paper"><div class="contact-grid"><div class="contact-copy"><span class="section-tag">${t("contactInfo")}</span><h2>${t("contactTitle")}</h2><p>${t("contactIntro")}</p>
      <dl class="contact-info"><div><dt>${t("contactEmail")}</dt><dd>${CONFIG.email ? `<a href="mailto:${escapeHTML(CONFIG.email)}">${escapeHTML(CONFIG.email)}</a>` : (isEnglish() ? "Shared after host contact details are configured" : "Dapat dihubungi setelah email pengelola ditambahkan")}</dd></div>
      <div><dt>${t("contactPhone")}</dt><dd>${CONFIG.whatsappNumber ? `<a href="https://wa.me/${escapeHTML(CONFIG.whatsappNumber)}">${escapeHTML(CONFIG.whatsappNumber)}</a>` : (isEnglish() ? "Add the host's number before publishing" : "Tambahkan nomor pengelola sebelum publikasi")}</dd></div>
      <div><dt>${t("contactLocation")}</dt><dd>${t("contactLocationText")}</dd></div><div><dt>${t("contactHours")}</dt><dd>${t("contactHoursText")}</dd></div></dl></div>${contactForm(initial)}</div></section>
    <section class="section section-soft section-tight"><div class="map-panel"><div class="map-panel-content"><span class="map-pin"><span>⌖</span></span><p>${t("mapText")}</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.propertyName + " " + CONFIG.location)}" target="_blank" rel="noopener noreferrer">${t("mapLabel")} ↗</a></div></div>
      <div class="policy-grid"><article class="policy-item"><strong>${t("bookingPolicy")}</strong><p>${t("bookingPolicyText")}</p></article><article class="policy-item"><strong>${t("depositPolicy")}</strong><p>${t("depositPolicyText")}</p></article><article class="policy-item"><strong>${t("cancelPolicy")}</strong><p>${t("cancelPolicyText")}</p></article></div></section>`;
}

function renderActivityDetail(slug) {
  const item = activities.find((activity) => activity.slug === slug);
  if (!item) return notFound();
  const title = localized(item, "title");
  return `<section class="detail-hero">${img(item.image, item.alt, "", "eager")}<div class="detail-hero-content"><span class="eyebrow">${escapeHTML(localized(item, "category"))}</span><h1>${escapeHTML(title)}</h1><p>${escapeHTML(localized(item, "summary"))}</p>
    <div class="detail-meta"><span>${escapeHTML(localized(item, "duration"))}</span><span>${item.distance}</span><span>${escapeHTML(localized(item, "difficulty"))}</span><span>${escapeHTML(localized(item, "season"))}</span></div></div></section>
    <section class="section section-paper"><div class="detail-layout"><article class="detail-copy"><span class="section-tag">${t("activityFaq")}</span><h2>${escapeHTML(title)}</h2><p>${escapeHTML(localized(item, "description"))}</p>
      <div class="detail-gallery">${item.gallery.map((photo, index) => `<button type="button" class="gallery-open" data-index="${galleryItems.length + index}" aria-label="${isEnglish() ? "Open activity photo" : "Buka foto aktivitas"}">${img(photo, `${item.alt} ${index + 1}`)}</button>`).join("")}</div>
      <h3>${t("itinerary")}</h3><ul>${item.itinerary.map(([time, description]) => `<li><strong>${time}</strong> — ${escapeHTML(isEnglish() ? ({
        "Bertemu pemandu dan menikmati minuman hangat": "Meet your guide and enjoy a warm drink",
        "Berjalan santai melewati kebun dan jalur hutan": "Walk through village gardens and forest trails",
        "Waktu bebas di sekitar air terjun": "Enjoy free time by the waterfall",
        "Kembali ke titik awal": "Return to the starting point",
        "Bertemu pemandu dan pemeriksaan perlengkapan": "Meet your guide and check your gear",
        "Memulai pendakian dengan ritme santai": "Begin the climb at an easy pace",
        "Sarapan ringan dan menikmati pemandangan": "Enjoy a light breakfast and the view",
        "Bertemu tuan rumah di kebun": "Meet your host at the garden",
        "Tur singkat dan cerita proses panen": "Take a short tour and learn about the harvest",
        "Menyeduh dan mencicipi kopi": "Brew and taste local coffee",
      }[description] || description) : description)}</li>`).join("")}</ul>
      <div class="split-story" style="gap:24px;align-items:start"><div><h3>${t("included")}</h3><ul>${item.included.map((text) => `<li>${escapeHTML(isEnglish() ? ({
        "Pemandu lokal": "Local guide", "Air minum isi ulang": "Refillable drinking water", "Tiket masuk kawasan": "Area entrance fee", "Sarapan ringan": "Light breakfast", "Perlengkapan pribadi": "Personal equipment", "Pemandu kebun": "Garden guide", "Kopi atau teh lokal": "Local coffee or tea", "Camilan sederhana": "Simple snack",
      }[text] || text) : text)}</li>`).join("")}</ul></div><div><h3>${t("excluded")}</h3><ul>${item.excluded.map((text) => `<li>${escapeHTML(isEnglish() ? ({
        "Transportasi menuju titik kumpul": "Transport to the meeting point", "Makan siang": "Lunch", "Perlengkapan pribadi": "Personal equipment", "Belanja produk kebun": "Garden purchases",
      }[text] || text) : text)}</li>`).join("")}</ul></div></div>
      <h3>${t("preparation")}</h3><ul>${item.essentials.map((text) => `<li>${escapeHTML(isEnglish() ? ({
        "Sepatu yang nyaman dan tidak licin": "Comfortable, non-slip shoes", "Baju ganti dan tas kecil": "A change of clothes and a small bag", "Botol minum pribadi": "Your own refillable bottle", "Sepatu trekking": "Trekking shoes", "Jaket ringan": "A light jacket", "Lampu kepala": "A headlamp", "Topi atau pelindung matahari": "A hat or sun protection", "Sepatu nyaman": "Comfortable shoes",
      }[text] || text) : text)}</li>`).join("")}</ul>
      <h3>${t("activityFaq")}</h3><div class="activity-faq">${(isEnglish() ? item.faqsEn : item.faqs).map(([question, answer], index) => `<article class="faq-item">
        <button class="faq-question" type="button" aria-expanded="false" aria-controls="activity-faq-${item.slug}-${index}"><span>${escapeHTML(question)}</span><span aria-hidden="true">+</span></button>
        <div class="faq-answer" id="activity-faq-${item.slug}-${index}" hidden>${escapeHTML(answer)}</div></article>`).join("")}</div></article>
      <aside class="detail-aside"><p class="price">${formatPrice(item.price)}</p><p class="price-note">${t("perPerson")} · ${escapeHTML(localized(item, "duration"))}</p><a class="button button-dark" href="#/kontak?activity=${encodeURIComponent(item.slug)}" data-route="/kontak?activity=${encodeURIComponent(item.slug)}">${t("contactAbout")} ↗</a>
        <ul class="amenity-list"><li>${t("distance")}: ${item.distance}</li><li>${t("difficulty")}: ${escapeHTML(localized(item, "difficulty"))}</li><li>${t("minimumAge")}: ${item.age}</li><li>${t("season")}: ${escapeHTML(localized(item, "season"))}</li></ul></aside></div></section>
    <section class="section section-soft">${sectionHeading("", t("relatedActivities"), "", "", "")}<div class="card-grid">${activities.filter((activity) => activity.slug !== slug).map(activityCard).join("")}</div></section>`;
}

function renderRoomDetail(slug) {
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return notFound();
  return `<section class="detail-hero">${img(room.image, room.alt, "", "eager")}<div class="detail-hero-content"><span class="eyebrow">${escapeHTML(localized(room, "type"))}</span><h1>${escapeHTML(localized(room, "title"))}</h1><p>${escapeHTML(localized(room, "description"))}</p></div></section>
    <section class="section section-paper"><div class="detail-layout"><article class="detail-copy"><span class="section-tag">${t("roomDetails")}</span><h2>${escapeHTML(localized(room, "title"))}</h2><p>${escapeHTML(localized(room, "description"))}</p>
      <div class="detail-gallery">${room.gallery.map((photo, index) => `<button type="button" class="room-photo" data-photo="${photo}" data-alt="${escapeHTML(room.alt)}" aria-label="${isEnglish() ? "View room photo" : "Lihat foto kamar"}">${img(photo, `${room.alt} ${index + 1}`)}</button>`).join("")}</div>
      <h3>${t("amenities")}</h3><ul class="amenity-list">${localized(room, "amenities").map((amenity) => `<li>${escapeHTML(amenity)}</li>`).join("")}</ul>
      <h3>${t("houseRules")}</h3><p>${escapeHTML(localized(room, "rules"))}</p></article>
      <aside class="detail-aside"><p class="price">${formatPrice(room.price)}</p><p class="price-note">${t("perNight")} · ${room.capacity} ${t("guests").toLowerCase()}</p>
        <form class="room-booking-form" id="room-booking-form"><input type="hidden" name="room" value="${room.slug}">
          <label class="field"><span>${t("checkIn")}</span><input name="checkin" type="date" required></label>
          <label class="field"><span>${t("checkOut")}</span><input name="checkout" type="date" required></label>
          <label class="field"><span>${t("guestsLabel")}</span><select name="guests">${[1, 2, 3, 4, 5, 6].map((number) => `<option value="${number}" ${Math.min(room.capacity, 2) === number ? "selected" : ""}>${number}${number === 6 ? "+" : ""}</option>`).join("")}</select></label>
          <button class="button button-dark" type="submit">${t("contactToBook")} ↗</button><p class="form-status" role="status" aria-live="polite"></p>
        </form><ul class="amenity-list"><li>${t("roomCapacity")}: ${room.capacity}</li><li>${t("roomSize")}: ${room.size}</li><li>${t("roomBed")}: ${room.beds}</li><li>${t("checkIn")}: 14.00</li><li>${t("checkOut")}: 12.00</li></ul><p class="aside-note">${t("bookingPolicyText")}</p></aside></div></section>
    <section class="section section-soft">${sectionHeading("", t("otherRooms"), "", "", "")}<div class="card-grid card-grid-four">${rooms.filter((item) => item.slug !== slug).map(roomCard).join("")}</div></section>`;
}

function renderArticle(slug) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) return notFound();
  return `${pageHero(escapeHTML(localized(article, "title")), `${escapeHTML(localized(article, "category"))} · ${article.date} · ${escapeHTML(localized(article, "read"))}`, article.image, article.alt, t("navJournal"))}
    <section class="section section-paper"><article class="article-body">${img(article.image, article.alt, "article-cover")}
      <p class="article-lede">${escapeHTML(localized(article, "summary"))}</p>
      ${(isEnglish() ? article.paragraphsEn : article.paragraphs).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}</article></section>`;
}

function renderPrivacy() {
  return `${pageHero(t("privacyTitle"), t("privacyIntro"), image("photo-1470770841072-f978cf4d019e", 1200), "Lanskap untuk perjalanan tenang", t("privacy"))}
    <section class="section section-paper"><article class="article-body"><p>${t("privacyIntro")}</p><p>${t("privacyBody")}</p></article></section>`;
}

function notFound() {
  return `<section class="not-found"><span class="section-tag">404</span><h1>${t("notFoundTitle")}</h1><p>${t("notFoundTitle")}</p><a class="button button-dark" href="#/" data-route="/">${t("backHome")} ↗</a></section>`;
}

function updateActiveNavigation(path) {
  const parent = `/${path.split("/")[1] || ""}`;
  document.querySelectorAll(".primary-nav a").forEach((link) => {
    const target = link.dataset.route;
    const active = target === parent || (path === "/" && target === "/");
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function render() {
  const path = route().split("?")[0];
  const parts = path.split("/").filter(Boolean);
  document.body.classList.toggle("home-route", path === "/");
  if (path === "/") main.innerHTML = renderHome();
  else if (path === "/aktivitas") main.innerHTML = renderActivities();
  else if (path === "/homestay") main.innerHTML = renderRooms();
  else if (path === "/galeri") main.innerHTML = renderGallery();
  else if (path === "/jurnal") main.innerHTML = renderJournal();
  else if (path === "/tentang") main.innerHTML = renderAbout();
  else if (path === "/faq") main.innerHTML = renderFaq();
  else if (path === "/kontak") main.innerHTML = renderContact();
  else if (path === "/privasi") main.innerHTML = renderPrivacy();
  else if (parts[0] === "aktivitas" && parts[1]) main.innerHTML = renderActivityDetail(parts[1]);
  else if (parts[0] === "kamar" && parts[1]) main.innerHTML = renderRoomDetail(parts[1]);
  else if (parts[0] === "jurnal" && parts[1]) main.innerHTML = renderArticle(parts[1]);
  else main.innerHTML = notFound();
  setRoomBookingDateMinimums();
  document.title = `${pageTitle(path)} — ${CONFIG.propertyName}`;
  const description = pageDescription(path);
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[property="og:image"]').content = pageImage(path);
  updateActiveNavigation(path);
  document.querySelector(".primary-nav").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  document.querySelector(".menu-toggle").setAttribute("aria-label", isEnglish() ? "Open navigation" : "Buka navigasi");
  if (path === "/aktivitas") filterActivities("all");
  if (path === "/homestay") filterRooms();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function pageDescription(path) {
  if (path.startsWith("/aktivitas/")) {
    const item = activities.find((activity) => activity.slug === path.split("/")[2]);
    if (item) return localized(item, "summary");
  }
  if (path.startsWith("/kamar/")) {
    const item = rooms.find((room) => room.slug === path.split("/")[2]);
    if (item) return localized(item, "description");
  }
  if (path.startsWith("/jurnal/")) {
    const item = articles.find((article) => article.slug === path.split("/")[2]);
    if (item) return localized(item, "summary");
  }
  const descriptions = {
    "/": t("heroCopy"),
    "/aktivitas": t("activitiesIntro"),
    "/homestay": t("roomsIntro"),
    "/galeri": t("galleryPageIntro"),
    "/jurnal": t("journalPageIntro"),
    "/tentang": t("aboutIntro"),
    "/faq": t("faqIntro"),
    "/kontak": t("contactIntro"),
    "/privasi": t("privacyIntro"),
  };
  return descriptions[path] || t("notFoundTitle");
}

function pageImage(path) {
  if (path.startsWith("/aktivitas/")) return activities.find((activity) => activity.slug === path.split("/")[2])?.image || image("photo-1448375240586-882707db888b", 1600);
  if (path.startsWith("/kamar/")) return rooms.find((room) => room.slug === path.split("/")[2])?.image || image("photo-1449158743715-0a90ebb6d2d8", 1600);
  if (path.startsWith("/jurnal/")) return articles.find((article) => article.slug === path.split("/")[2])?.image || image("photo-1470770841072-f978cf4d019e", 1600);
  return image("photo-1448375240586-882707db888b", 1600);
}

function pageTitle(path) {
  if (path.startsWith("/aktivitas/")) return activities.find((item) => item.slug === path.split("/")[2]) ? localized(activities.find((item) => item.slug === path.split("/")[2]), "title") : t("notFoundTitle");
  if (path.startsWith("/kamar/")) return rooms.find((item) => item.slug === path.split("/")[2]) ? localized(rooms.find((item) => item.slug === path.split("/")[2]), "title") : t("notFoundTitle");
  if (path.startsWith("/jurnal/")) return articles.find((item) => item.slug === path.split("/")[2]) ? localized(articles.find((item) => item.slug === path.split("/")[2]), "title") : t("notFoundTitle");
  const titles = {
    "/": "Pulang ke alam",
    "/aktivitas": t("navActivities"),
    "/homestay": t("navRooms"),
    "/galeri": t("navGallery"),
    "/jurnal": t("navJournal"),
    "/tentang": t("navAbout"),
    "/faq": "FAQ",
    "/kontak": t("contactShort"),
    "/privasi": t("privacy"),
  };
  return titles[path] || CONFIG.propertyName;
}

function filterActivities(value) {
  const grid = document.querySelector("#activity-grid");
  if (!grid) return;
  const filtered = value === "all" ? activities : activities.filter((item) => localized(item, "category") === value);
  grid.innerHTML = filtered.length ? filtered.map(activityCard).join("") : `<p class="empty-results">${t("notFoundTitle")}</p>`;
  document.querySelector("#activity-count").textContent = `${filtered.length} ${t("shown")}`;
  document.querySelectorAll('[data-filter="activity"]').forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.value === value)));
}

function filterRooms() {
  const grid = document.querySelector("#room-grid");
  if (!grid) return;
  const capacity = Number(document.querySelector("#capacity-filter")?.value || 0);
  const maxPrice = Number(document.querySelector("#room-max-price")?.value || 0);
  const amenity = document.querySelector("#room-amenity")?.value || "";
  const sort = document.querySelector("#room-sort")?.value || "default";
  let filtered = rooms.filter((room) =>
    room.capacity >= capacity &&
    (!maxPrice || room.price <= maxPrice) &&
    (!amenity || room.amenityCodes.includes(amenity))
  );
  if (sort === "asc") filtered = filtered.sort((a, b) => a.price - b.price);
  if (sort === "desc") filtered = filtered.sort((a, b) => b.price - a.price);
  grid.innerHTML = filtered.length ? filtered.map(roomCard).join("") : `<p class="empty-results">${t("notFoundTitle")}</p>`;
  document.querySelector("#room-count").textContent = `${filtered.length} ${t("shown")}`;
}

function openLightbox(index) {
  lightboxItems = [
    ...galleryItems.map((item) => ({
      ...item,
      alt: isEnglish() ? item.altEn : item.alt,
      caption: isEnglish() ? item.captionEn : item.caption,
    })),
    ...activities.flatMap((item) => item.gallery.map((src) => ({ src, alt: item.alt, caption: localized(item, "title") }))),
  ];
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const lightbox = document.querySelector("#lightbox") || createLightbox();
  lightbox.hidden = false;
  document.body.classList.add("modal-open");
  showLightboxImage();
  lightbox.querySelector(".lightbox-close").focus();
}

function createLightbox() {
  const node = document.createElement("div");
  node.className = "lightbox";
  node.id = "lightbox";
  node.setAttribute("role", "dialog");
  node.setAttribute("aria-modal", "true");
  node.setAttribute("aria-label", t("galleryPageTitle"));
  node.innerHTML = `<button type="button" class="lightbox-close" aria-label="${t("close")}">×</button>
    <button type="button" class="lightbox-prev" aria-label="${isEnglish() ? "Previous image" : "Foto sebelumnya"}">‹</button><img src="" alt="">
    <button type="button" class="lightbox-next" aria-label="${isEnglish() ? "Next image" : "Foto berikutnya"}">›</button><span class="lightbox-caption"></span>`;
  document.body.append(node);
  return node;
}

function showLightboxImage() {
  const item = lightboxItems[lightboxIndex];
  const lightbox = document.querySelector("#lightbox");
  if (!item || !lightbox) return;
  lightbox.querySelector("img").src = item.src;
  lightbox.querySelector("img").alt = item.alt;
  lightbox.querySelector(".lightbox-caption").textContent = item.caption || "";
}

function closeLightbox() {
  const lightbox = document.querySelector("#lightbox");
  if (lightbox) lightbox.hidden = true;
  document.body.classList.remove("modal-open");
}

function openBookingModal(prefill = {}) {
  const modalRoot = document.querySelector("#modal-root");
  modalRoot.innerHTML = `<div class="modal-backdrop" id="booking-modal" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="modal-close" type="button" aria-label="${t("close")}">×</button><h2 id="modal-title">${t("bookNow")}</h2><p>${t("formIntro")}</p>${contactForm(prefill)}</section></div>`;
  document.body.classList.add("modal-open");
  modalRoot.querySelector(".modal-close").focus();
}

function closeBookingModal() {
  document.querySelector("#modal-root").innerHTML = "";
  document.body.classList.remove("modal-open");
}

function openHeroVideo() {
  const modalRoot = document.querySelector("#modal-root");
  modalRoot.innerHTML = `<div class="hero-video-backdrop" id="hero-video-modal" role="presentation">
    <section class="hero-video-dialog" role="dialog" aria-modal="true" aria-labelledby="hero-video-title">
      <button class="hero-video-close" type="button" aria-label="${t("videoClose")}">×</button>
      <span class="section-tag">${t("videoLabel")}</span><h2 id="hero-video-title">${t("videoTitle")}</h2>
      <video controls autoplay playsinline preload="none" poster="${image("photo-1490750967868-88aa4486c946")}" aria-label="${t("videoPlay")}">
        <source src="${CONFIG.heroVideoUrl}" type="video/mp4">
      </video>
      <p class="video-status" role="status" aria-live="polite"></p>
      <div class="video-credit"><span>${t("videoSource")}</span><span>${t("videoCredit")}</span>
        <a href="${CONFIG.heroVideoCreditUrl}" target="_blank" rel="noopener noreferrer">MDN Web Docs ↗</a>
        <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Creative Commons CC0 ↗</a>
      </div>
    </section>
  </div>`;
  document.body.classList.add("modal-open");
  const video = modalRoot.querySelector("video");
  video.play().catch(() => {
    modalRoot.querySelector(".video-status").textContent = t("videoManualPlay");
  });
  modalRoot.querySelector(".hero-video-close").focus();
}

function closeHeroVideo() {
  const modal = document.querySelector("#hero-video-modal");
  modal?.querySelector("video")?.pause();
  modal?.remove();
  document.body.classList.remove("modal-open");
}

function buildMessage(form) {
  const data = new FormData(form);
  const room = rooms.find((item) => item.slug === data.get("room"));
  const lines = [
    `${CONFIG.propertyName} — ${isEnglish() ? "Booking enquiry" : "Permintaan pemesanan"}`,
    `${t("fullName")}: ${data.get("name")}`,
    `${t("emailLabel")}: ${data.get("email")}`,
    data.get("phone") ? `${t("phoneLabel")}: ${data.get("phone")}` : "",
    `${t("interestLabel")}: ${data.get("interest")}`,
    data.get("dates") ? `${t("dateLabel")}: ${data.get("dates")}` : "",
    `${t("guestsLabel")}: ${data.get("guests")}`,
    room ? `${t("roomLabel")}: ${localized(room, "title")}` : "",
    data.get("activity") ? `${t("contactAbout")}: ${localized(activities.find((item) => item.slug === data.get("activity")) || {}, "title") || data.get("activity")}` : "",
    data.get("message") ? `${t("messageLabel")}: ${data.get("message")}` : "",
  ];
  return lines.filter(Boolean).join("\n");
}

function setFormStatus(form, message) {
  const status = form.querySelector(".form-status");
  if (status) status.textContent = message;
}

function handleContactSubmit(form) {
  const data = new FormData(form);
  if (data.get("website")) return;
  const message = buildMessage(form);
  let openedChannel = false;
  if (CONFIG.whatsappNumber) {
    const url = `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    openedChannel = true;
  }
  if (CONFIG.email) {
    const subject = encodeURIComponent(`${CONFIG.propertyName} — ${isEnglish() ? "Booking enquiry" : "Permintaan pemesanan"}`);
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
    openedChannel = true;
  }
  if (!CONFIG.whatsappNumber && !CONFIG.email) {
    setFormStatus(form, t("whatsappConfigured"));
    return;
  }
  setFormStatus(form, openedChannel ? t("requestPrepared") : t("emailConfigured"));
}

function setRoomBookingDateMinimums() {
  const form = document.querySelector("#room-booking-form");
  if (!form) return;
  const checkin = form.querySelector('[name="checkin"]');
  const checkout = form.querySelector('[name="checkout"]');
  if (!checkin || !checkout) return;
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  checkin.min = localToday;
  checkout.min = checkin.value ? checkin.value : localToday;
  checkin.addEventListener("change", () => {
    checkout.min = checkin.value;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
  });
}

document.addEventListener("click", (event) => {
  const routeLink = event.target.closest("[data-route]");
  if (routeLink) {
    const target = routeLink.dataset.route;
    if (routeLink.getAttribute("href")?.startsWith("#")) {
      event.preventDefault();
      location.hash = target;
      if (target === route()) render();
    }
  }
  const filter = event.target.closest('[data-filter="activity"], [data-filter="gallery"]');
  if (filter?.dataset.filter === "activity") filterActivities(filter.dataset.value);
  if (filter?.dataset.filter === "gallery") {
    galleryFilter = filter.dataset.value;
    render();
  }
  const galleryTrigger = event.target.closest(".gallery-open");
  if (galleryTrigger) openLightbox(Number(galleryTrigger.dataset.index));
  if (event.target.closest(".room-photo")) {
    const trigger = event.target.closest(".room-photo");
    lightboxItems = [{ src: trigger.dataset.photo, alt: trigger.dataset.alt, caption: trigger.dataset.alt }];
    lightboxIndex = 0;
    const lightbox = document.querySelector("#lightbox") || createLightbox();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    showLightboxImage();
    lightbox.querySelector(".lightbox-close").focus();
  }
  if (event.target.closest(".lightbox-close")) closeLightbox();
  if (event.target.closest(".lightbox-prev")) {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    showLightboxImage();
  }
  if (event.target.closest(".lightbox-next")) {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    showLightboxImage();
  }
  if (event.target.classList.contains("lightbox")) closeLightbox();
  if (event.target.closest(".menu-toggle")) {
    const menu = document.querySelector(".primary-nav");
    const open = menu.classList.toggle("is-open");
    event.target.closest(".menu-toggle").setAttribute("aria-expanded", String(open));
  }
  if (event.target.closest(".language-switch")) setLanguage(language === "id" ? "en" : "id");
  if (event.target.closest('[data-action="play-hero-video"]')) openHeroVideo();
  if (event.target.closest(".hero-video-close") || event.target.id === "hero-video-modal") closeHeroVideo();
  if (event.target.closest(".faq-question")) {
    const button = event.target.closest(".faq-question");
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    answer.hidden = expanded;
    button.lastElementChild.textContent = expanded ? "+" : "−";
  }
  if (event.target.closest(".modal-close") || event.target.id === "booking-modal") closeBookingModal();
  if (event.target.closest("#cookie-accept, #cookie-reject")) {
    localStorage.setItem("rimba-cookie-consent", event.target.closest("#cookie-accept") ? "accepted" : "essential");
    document.querySelector("#cookie-banner").hidden = true;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches("#capacity-filter, #room-max-price, #room-amenity, #room-sort")) filterRooms();
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "room-booking-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const checkin = String(formData.get("checkin") || "");
    const checkout = String(formData.get("checkout") || "");
    if (checkout <= checkin) {
      event.target.querySelector('[name="checkout"]').setCustomValidity(t("invalidDate"));
      event.target.querySelector('[name="checkout"]').reportValidity();
      return;
    }
    event.target.querySelector('[name="checkout"]').setCustomValidity("");
    location.hash = `/kontak?checkin=${encodeURIComponent(checkin)}&checkout=${encodeURIComponent(checkout)}&guests=${encodeURIComponent(formData.get("guests"))}&room=${encodeURIComponent(formData.get("room"))}`;
  }
  if (event.target.id === "contact-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    handleContactSubmit(event.target);
  }
  if (event.target.id === "newsletter-form") {
    event.preventDefault();
    if (new FormData(event.target).get("website")) return;
    document.querySelector("#newsletter-note").textContent = t("newsletterSuccess");
    event.target.reset();
  }
});

document.addEventListener("keydown", (event) => {
  const lightbox = document.querySelector("#lightbox");
  if (event.key === "Escape") {
    closeLightbox();
    closeBookingModal();
    closeHeroVideo();
    document.querySelector(".primary-nav").classList.remove("is-open");
  }
  if (lightbox && !lightbox.hidden && event.key === "ArrowRight") {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    showLightboxImage();
  }
  if (lightbox && !lightbox.hidden && event.key === "ArrowLeft") {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    showLightboxImage();
  }
});

window.addEventListener("hashchange", render);
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#cookie-banner").hidden = Boolean(localStorage.getItem("rimba-cookie-consent"));
setRoomBookingDateMinimums();
setLanguage(language);

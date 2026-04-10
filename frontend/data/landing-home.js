const landingHome = {
  release: '1.6.0-beta.5',
  date: '2026.04.10',
  languageLabel: { id: 'Pilih bahasa', en: 'Choose language' },
  brandLabel: { id: 'Situs resmi', en: 'Official site' },
  releaseLabel: { id: 'Build', en: 'Build' },
  kicker: { id: 'Top up resmi', en: 'Official top-up site' },
  title: {
    id: 'Masuk akun, verifikasi UID, lalu buka store resmi dengan jalur yang jelas.',
    en: 'Sign in, verify the UID, then open the official store through one clear path.',
  },
  body: {
    id: 'Landing ini dipersempit untuk tiga hal: masuk ke akun yang sama, buka paket aktif, dan cek hasil order tanpa pindah alur.',
    en: 'This landing page is reduced to three things: sign in on the same account, open the active packs, and check the order result without losing the flow.',
  },
  trustPills: [
    { id: 'Official site', en: 'Official site' },
    { id: 'UID verified delivery', en: 'UID-verified delivery' },
    { id: 'Dashboard-linked order', en: 'Dashboard-linked order' },
  ],
  primaryAction: {
    href: '/topup',
    label: { id: 'Buka store', en: 'Open store' },
  },
  secondaryAction: {
    href: '/login',
    label: { id: 'Masuk akun', en: 'Sign in' },
  },
  showcase: {
    label: { id: 'Ringkasan live', en: 'Live summary' },
    title: {
      id: 'Store resmi tetap pendek dan langsung ke inti.',
      en: 'The official store stays short and focused on the essentials.',
    },
    body: {
      id: 'Tidak ada lane dekoratif, roadmap terbuka, atau panel berulang. User langsung paham apa yang harus dilakukan berikutnya.',
      en: 'There are no decorative lanes, open roadmap packs, or repeated panels. Players can see the next action immediately.',
    },
    image: '/assets/brand-runner-portrait-v1.jpg',
    metrics: [
      {
        label: { id: 'Paket live', en: 'Live packs' },
        value: { id: '7 produk aktif', en: '7 active products' },
      },
      {
        label: { id: 'Mata uang', en: 'Currency' },
        value: 'IDR',
      },
      {
        label: { id: 'Order lane', en: 'Order lane' },
        value: { id: 'Akun yang sama', en: 'Same account' },
      },
    ],
  },
  flow: {
    kicker: { id: 'Alur resmi', en: 'Official flow' },
    title: {
      id: 'Tiga langkah yang lebih mudah dipahami.',
      en: 'Three steps that are easier to understand.',
    },
    body: {
      id: 'Pola ini mengikuti official webpay: akun dulu, target player jelas, lalu status order tetap bisa dibaca ulang.',
      en: 'This pattern follows official webpay: account first, player target stays explicit, then the order status can be checked again.',
    },
    steps: [
      {
        title: { id: 'Masuk akun web', en: 'Sign in to the web account' },
        body: {
          id: 'Akun yang sama menyimpan session, receipt, dan riwayat order.',
          en: 'The same account keeps the session, receipts, and order history.',
        },
      },
      {
        title: { id: 'Verifikasi UID aktif', en: 'Verify the active UID' },
        body: {
          id: 'Checkout baru dibuka sesudah target player benar.',
          en: 'Checkout opens only after the player target is confirmed.',
        },
      },
      {
        title: { id: 'Bayar lalu cek status', en: 'Pay and check the status' },
        body: {
          id: 'Status order kembali ke dashboard dan help dipakai jika hasilnya tidak sinkron.',
          en: 'The order status returns to the dashboard and help is used if the result does not match.',
        },
      },
    ],
  },
  store: {
    kicker: { id: 'Checkout live', en: 'Live checkout' },
    title: {
      id: 'Checkout publik hanya menampilkan paket yang benar-benar aktif.',
      en: 'The public checkout shows only the packs that are actually live.',
    },
    body: {
      id: 'Landing tidak lagi mengaburkan jalur store. User langsung melihat bahwa checkout resmi hanya dibuka untuk paket aktif.',
      en: 'The landing page no longer blurs the store path. Players can immediately see that official checkout is limited to the active packs.',
    },
    packs: [
      {
        name: 'Gems Small Pack',
        tag: { id: 'Live now', en: 'Live now' },
      },
      {
        name: 'Gems Mega Pack',
        tag: { id: 'Live now', en: 'Live now' },
      },
      {
        name: 'Starter Bundle',
        tag: { id: 'Live now', en: 'Live now' },
      },
      {
        name: 'Progress Bundle',
        tag: { id: 'Live now', en: 'Live now' },
      },
    ],
    points: [
      {
        id: 'paket roadmap tetap dipisah dari checkout publik',
        en: 'roadmap packs stay outside the public checkout',
      },
      {
        id: 'grant dan status order tetap menempel ke akun yang sama',
        en: 'grant and order status stay tied to the same account',
      },
      {
        id: 'copy store dipersempit agar user cepat memilih jalur',
        en: 'the store copy is reduced so players can choose the lane quickly',
      },
    ],
  },
  support: {
    kicker: { id: 'Panduan order', en: 'Order guidance' },
    title: {
      id: 'Kalau hasil order belum masuk, jangan ulangi pembayaran.',
      en: 'If the order result has not arrived yet, do not repeat the payment.',
    },
    body: {
      id: 'Pola bantuan mengikuti guidance resmi yang aman: cek akun yang sama dulu, lalu siapkan data order sebelum eskalasi.',
      en: 'The support pattern follows safer official guidance: check the same account first, then prepare the order details before escalation.',
    },
    points: [
      {
        id: 'cek lagi dashboard dan akun yang dipakai saat checkout',
        en: 'check the dashboard and the same account used during checkout',
      },
      {
        id: 'siapkan UID, order ID, dan bukti pembayaran',
        en: 'prepare the UID, order ID, and proof of payment',
      },
      {
        id: 'pakai help jika status payment dan grant tidak sinkron',
        en: 'use help when the payment and grant status do not match',
      },
    ],
  },
  finalCta: {
    kicker: { id: 'Situs resmi', en: 'Official site' },
    title: {
      id: 'Buka store resmi atau cek panduan sebelum checkout.',
      en: 'Open the official store or check the guidance before checkout.',
    },
    body: {
      id: 'Jalur ini dibuat lebih ringan, lebih jelas, dan tetap menjaga order berada di akun yang sama.',
      en: 'This path is lighter, clearer, and still keeps the order on the same account.',
    },
    actions: [
      {
        href: '/topup',
        label: { id: 'Buka store', en: 'Open store' },
        tone: 'primary',
      },
      {
        href: '/help',
        label: { id: 'Buka help', en: 'Open help' },
        tone: 'secondary',
      },
    ],
  },
};

export default landingHome;

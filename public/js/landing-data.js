window.landingData = {
  heroSlides: [
    {
      image: 'assets/brand-hero-portal-v1.jpg',
      badge: { id: 'Portal resmi Anomaly Rush', en: 'Anomaly Rush official portal' },
      title: { id: 'ANOMALY RUSH', en: 'ANOMALY RUSH' },
      body: {
        id: 'Masuk, cek update portal, lalu arahkan top-up ke Game UID yang sudah terverifikasi.',
        en: 'Sign in, review portal updates, then route top-up to a verified Game UID.',
      },
      sceneLabel: { id: 'Fungsi utama', en: 'Core functions' },
      sceneTags: [
        { id: 'Store resmi', en: 'Official store' },
        { id: 'Top-up aman', en: 'Secure top-up' },
      ],
      rewardLabel: { id: 'Yang tersedia', en: 'Available now' },
      rewardTags: [
        { id: 'Buka store', en: 'Open store' },
        { id: 'Verifikasi UID', en: 'Verify UID' },
      ],
      panelLabel: { id: 'Ringkasan', en: 'Overview' },
      panelMeta: { id: 'Status portal', en: 'Portal status' },
      brief: [
        { label: { id: 'Status', en: 'Status' }, value: { id: 'Portal aktif', en: 'Portal live' } },
        {
          label: { id: 'Store', en: 'Store' },
          value: { id: 'Checkout resmi', en: 'Official checkout' },
        },
        { label: { id: 'Flow', en: 'Flow' }, value: { id: 'Top-up mandiri', en: 'Self top-up' } },
      ],
      alertLabel: { id: 'Catatan', en: 'Note' },
      alertTitle: { id: 'Semua fitur inti siap dipakai', en: 'Core features are ready' },
      alertBody: {
        id: 'Gunakan store resmi untuk top-up dan dashboard untuk melacak order.',
        en: 'Use the official store for top-up and the dashboard to track orders.',
      },
    },
    {
      image: 'assets/brand-hero-command-v1.jpg',
      badge: { id: 'Akun dan jejak order', en: 'Account and order tracking' },
      title: { id: 'PANTAU AKUN DAN PESANAN', en: 'TRACK ACCOUNT AND ORDERS' },
      body: {
        id: 'Dashboard menyatukan UID, wallet, dan riwayat order dalam satu panel ringkas.',
        en: 'The dashboard keeps UID, wallet, and order history in one compact panel.',
      },
      sceneLabel: { id: 'Fungsi utama', en: 'Core functions' },
      sceneTags: [
        { id: 'Dashboard', en: 'Dashboard' },
        { id: 'Riwayat order', en: 'Order history' },
      ],
      rewardLabel: { id: 'Yang dipantau', en: 'What you track' },
      rewardTags: [
        { id: 'UID', en: 'UID' },
        { id: 'Wallet', en: 'Wallet' },
        { id: 'Status', en: 'Status' },
      ],
      panelLabel: { id: 'Ringkasan', en: 'Overview' },
      panelMeta: { id: 'Panel akun', en: 'Account panel' },
      brief: [
        { label: { id: 'UID', en: 'UID' }, value: { id: 'Target top-up', en: 'Top-up target' } },
        {
          label: { id: 'Wallet', en: 'Wallet' },
          value: { id: 'Saldo dan diamond', en: 'Balance and gems' },
        },
        {
          label: { id: 'History', en: 'History' },
          value: { id: 'Receipt dan status', en: 'Receipts and status' },
        },
      ],
      alertLabel: { id: 'Catatan', en: 'Note' },
      alertTitle: {
        id: 'Semua bukti tetap di akun yang sama',
        en: 'All evidence stays in one place',
      },
      alertBody: {
        id: 'Receipt, status pembayaran, dan review manual tetap menempel ke akun yang sama.',
        en: 'Receipts, payment status, and manual review stay attached to the same account.',
      },
    },
  ],
  updateSpotlight: {
    badge: { id: 'Portal refresh', en: 'Portal refresh' },
    version: '1.5.0-beta.2',
    date: '2026.03.28',
    title: {
      id: 'Portal kini fokus pada update, store resmi, dan top-up yang terikat ke akun.',
      en: 'The portal now focuses on updates, the official store, and account-linked top-up.',
    },
    body: {
      id: 'Homepage, dashboard, store, dan halaman bantuan sekarang memakai bahasa yang lebih langsung: user tahu harus mulai dari mana, ke mana top-up diarahkan, dan bagaimana melacak order.',
      en: 'The homepage, dashboard, store, and help pages now use more direct language: users know where to start, where top-up is routed, and how to track an order.',
    },
    metrics: [
      {
        label: { id: 'Portal focus', en: 'Portal focus' },
        value: { id: 'Game hub + official store', en: 'Game hub + official store' },
      },
      {
        label: { id: 'Checkout rule', en: 'Checkout rule' },
        value: { id: 'Linked account target', en: 'Linked account target' },
      },
      {
        label: { id: 'Support route', en: 'Support route' },
        value: { id: 'Help dekat dengan order', en: 'Help sits close to the order flow' },
      },
    ],
    points: [
      {
        id: 'landing kini langsung menjelaskan apa yang bisa dilakukan user dari halaman pertama',
        en: 'the landing page now explains what users can do from the first screen',
      },
      {
        id: 'update, store, dan dashboard sekarang saling terhubung dengan urutan yang jelas',
        en: 'updates, the store, and the dashboard now connect in a clear order',
      },
      {
        id: 'halaman help dan policy ditulis ulang supaya langsung menjawab kebutuhan user',
        en: 'help and policy pages are rewritten to answer user needs directly',
      },
    ],
  },
  signalBoard: {
    kicker: { id: 'Alur Top-Up Resmi', en: 'The Official Top-Up Flow' },
    title: {
      id: 'Tiga Langkah Aman Menuju Top-Up',
      en: 'Three Secure Steps to Top-Up',
    },
    body: {
      id: 'Masuk ke akun, verifikasi target UID, lalu lacak status order dari dashboard.',
      en: 'Sign in, verify the target UID, then track order status from the dashboard.',
    },
    lanes: [
      {
        tone: 'lime',
        kicker: { id: 'Step 1', en: 'Step 1' },
        state: { id: '1. Login Akun', en: '1. Account Login' },
        title: {
          id: 'Login membuka store dan dashboard.',
          en: 'Login opens the store and dashboard.',
        },
        body: {
          id: 'Akun web menjadi pemilik order, wallet, dan riwayat transaksi.',
          en: 'The web account becomes the owner of the order, wallet, and transaction history.',
        },
        items: [
          {
            icon: 'fa-solid fa-user',
            label: { id: 'Akun web', en: 'Web account' },
            value: { id: 'Satu pemilik untuk semua order', en: 'One owner for every order' },
          },
          {
            icon: 'fa-solid fa-lock',
            label: { id: 'Akses store', en: 'Store access' },
            value: { id: 'Baru penuh setelah login', en: 'Fully opens after login' },
          },
          {
            icon: 'fa-solid fa-credit-card',
            label: { id: 'Checkout resmi', en: 'Official checkout' },
            value: { id: 'Halaman store khusus', en: 'Dedicated store page' },
          },
        ],
      },
      {
        tone: 'cyan',
        kicker: { id: 'Step 2', en: 'Step 2' },
        state: { id: '2. Verifikasi UID', en: '2. UID Verification' },
        title: {
          id: 'Game UID harus linked dan verified.',
          en: 'The Game UID must be linked and verified.',
        },
        body: {
          id: 'Setiap pembelian diarahkan ke target player yang jelas.',
          en: 'Every purchase is routed to a clear player target.',
        },
        items: [
          {
            icon: 'fa-solid fa-id-badge',
            label: { id: 'Game UID', en: 'Game UID' },
            value: { id: 'Target order tetap jelas', en: 'The order target stays explicit' },
          },
          {
            icon: 'fa-solid fa-shield-check',
            label: { id: 'Challenge', en: 'Challenge' },
            value: { id: 'Verifikasi tetap wajib', en: 'Verification remains required' },
          },
          {
            icon: 'fa-solid fa-crosshairs',
            label: { id: 'Fulfillment', en: 'Fulfillment' },
            value: { id: 'Grant ke target yang benar', en: 'Grants route to the right target' },
          },
        ],
      },
      {
        tone: 'gold',
        kicker: { id: 'Step 3', en: 'Step 3' },
        state: { id: '3. Lacak Order', en: '3. Track Order' },
        title: {
          id: 'Dashboard dan help memegang jejak order yang sama.',
          en: 'The dashboard and help pages hold the same order trail.',
        },
        body: {
          id: 'Receipt, status pembayaran, dan manual review tetap berada di riwayat akun yang sama.',
          en: 'Receipts, payment status, and manual review stay inside the same account history.',
        },
        items: [
          {
            icon: 'fa-solid fa-receipt',
            label: { id: 'Riwayat order', en: 'Order history' },
            value: { id: 'Receipt mudah ditelusuri', en: 'Receipts stay easy to trace' },
          },
          {
            icon: 'fa-solid fa-headset',
            label: { id: 'Bantuan', en: 'Help' },
            value: {
              id: 'Bukti order tetap di akun yang sama',
              en: 'Order evidence stays in the same account',
            },
          },
          {
            icon: 'fa-solid fa-rotate-left',
            label: { id: 'Refund', en: 'Refund' },
            value: { id: 'Manual review bila perlu', en: 'Manual review when needed' },
          },
        ],
      },
    ],
  },
  updates: [
    {
      icon: 'fa-solid fa-tower-broadcast',
      tag: { id: 'Portal', en: 'Portal' },
      title: {
        id: 'Homepage sekarang langsung menunjukkan update, store resmi, dan bantuan.',
        en: 'The homepage now directly shows updates, official store access, and help.',
      },
      body: {
        id: 'User langsung melihat informasi yang dibutuhkan tanpa harus menebak arti istilah internal.',
        en: 'Users immediately see the information they need without guessing internal terminology.',
      },
      date: '2026.03.28',
      href: '/update',
      cta: { id: 'Lihat update', en: 'View updates' },
    },
    {
      icon: 'fa-solid fa-diamond',
      tag: { id: 'Store', en: 'Store' },
      title: {
        id: 'Store resmi memisahkan produk aktif dan produk berikutnya dengan jelas.',
        en: 'The official store clearly separates live products from upcoming products.',
      },
      body: {
        id: 'Diamond packs tetap menjadi produk aktif, sedangkan produk berikutnya tampil sebagai roadmap tanpa mengganggu checkout.',
        en: 'Diamond packs remain the live products while upcoming items stay visible as roadmap guidance without disrupting checkout.',
      },
      date: '2026.03.28',
      href: '/topup',
      cta: { id: 'Buka store', en: 'Open store' },
    },
    {
      icon: 'fa-solid fa-user-shield',
      tag: { id: 'Account', en: 'Account' },
      title: {
        id: 'Dashboard dipadatkan ke akun, UID, wallet, dan riwayat order.',
        en: 'The dashboard is tightened down to account state, UID, wallet, and order history.',
      },
      body: {
        id: 'Jejak transaksi dan target player tetap berada di satu panel akun yang singkat.',
        en: 'The transaction trail and player target stay inside one concise account panel.',
      },
      date: '2026.03.28',
      href: '/dashboard',
      cta: { id: 'Buka dashboard', en: 'Open dashboard' },
    },
    {
      icon: 'fa-solid fa-life-ring',
      tag: { id: 'Support', en: 'Support' },
      title: {
        id: 'Help, support, refund, privacy, dan terms ditulis ulang dengan bahasa yang lebih jelas.',
        en: 'Help, support, refund, privacy, and terms are rewritten with clearer language.',
      },
      body: {
        id: 'User sekarang tahu kapan harus eskalasi, bukti apa yang dibutuhkan, dan issue apa yang berada di luar scope portal.',
        en: 'Users now know when to escalate, what evidence is needed, and which issues sit outside the portal scope.',
      },
      date: '2026.03.28',
      href: '/help',
      cta: { id: 'Buka bantuan', en: 'Open help' },
    },
  ],
  cta: {
    kicker: { id: 'Official entry', en: 'Official entry' },
    title: {
      id: 'Buka store resmi atau lanjut ke dashboard akun.',
      en: 'Open the official store or continue to the account dashboard.',
    },
    body: {
      id: 'Portal ini dipakai untuk membuka top-up resmi, memastikan target player benar, dan menelusuri order bila ada kendala.',
      en: 'This portal is used to open official top-up, confirm the correct player target, and trace orders when there is an issue.',
    },
    primary: {
      href: '/topup',
      icon: 'fa-solid fa-bolt',
      label: { id: 'Buka Store', en: 'Open Store' },
    },
    secondary: {
      href: '/login',
      icon: 'fa-solid fa-right-to-bracket',
      label: { id: 'Masuk Dashboard', en: 'Enter Dashboard' },
    },
  },
  footer: {
    tagline: {
      id: 'Portal game dan pusat top-up resmi untuk Anomaly Rush',
      en: 'Official game portal and top-up center for Anomaly Rush',
    },
    summary: {
      id: 'Buka store resmi, verifikasi Game UID, dan lacak order dari satu portal resmi Anomaly Rush.',
      en: 'Open the official store, verify the Game UID, and trace orders from one official Anomaly Rush portal.',
    },
    socialLabel: {
      id: 'Channel',
      en: 'Channels',
    },
    quickLabel: {
      id: 'Akses cepat',
      en: 'Quick access',
    },
    policyLabel: {
      id: 'Bantuan dan legal',
      en: 'Help and legal',
    },
    paymentLabel: {
      id: 'Pembayaran',
      en: 'Payments',
    },
    platformLabel: {
      id: 'Download Game',
      en: 'Download Game',
    },
    copyright: {
      id: 'Copyright © 2026 Wonder World Host Ltd. All Rights Reserved.',
      en: 'Copyright © 2026 Wonder World Host Ltd. All Rights Reserved.',
    },
    socialLinks: [
      {
        key: 'instagram',
        href: 'https://instagram.com/',
        icon: 'fa-brands fa-instagram',
        label: { id: 'Instagram', en: 'Instagram' },
      },
      {
        key: 'discord',
        href: 'https://discord.com/',
        icon: 'fa-brands fa-discord',
        label: { id: 'Discord', en: 'Discord' },
      },
      {
        key: 'youtube',
        href: 'https://youtube.com/',
        icon: 'fa-brands fa-youtube',
        label: { id: 'YouTube', en: 'YouTube' },
      },
      {
        key: 'tiktok',
        href: 'https://tiktok.com/',
        icon: 'fa-brands fa-tiktok',
        label: { id: 'TikTok', en: 'TikTok' },
      },
    ],
    quickLinks: [
      { href: '/', label: { id: 'Home', en: 'Home' } },
      { href: '/update', label: { id: 'Update', en: 'Updates' } },
      { href: '/topup', label: { id: 'Top Up', en: 'Top Up' } },
      { href: '/dashboard', label: { id: 'Dashboard', en: 'Dashboard' } },
    ],
    policyLinks: [
      { href: '/help', label: { id: 'Bantuan', en: 'Help' } },
      { href: '/support', label: { id: 'Support', en: 'Support' } },
      { href: '/terms', label: { id: 'Syarat', en: 'Terms' } },
      { href: '/privacy', label: { id: 'Privasi', en: 'Privacy' } },
      { href: '/refund', label: { id: 'Refund', en: 'Refund' } },
    ],
    capabilities: [
      { id: 'Portal updates', en: 'Portal updates' },
      { id: 'Official store', en: 'Official store' },
      { id: 'Account dashboard', en: 'Account dashboard' },
      { id: 'Help docs', en: 'Help docs' },
    ],
    paymentMethods: [
      {
        icon: 'fa-brands fa-cc-visa',
        label: { id: 'Visa', en: 'Visa' },
      },
      {
        icon: 'fa-brands fa-cc-mastercard',
        label: { id: 'Mastercard', en: 'Mastercard' },
      },
      {
        icon: 'fa-brands fa-cc-apple-pay',
        label: { id: 'Apple Pay', en: 'Apple Pay' },
      },
      {
        icon: 'fa-brands fa-google-pay',
        label: { id: 'Google Pay', en: 'Google Pay' },
      },
      {
        icon: 'fa-solid fa-building-columns',
        label: { id: 'Bank Transfer', en: 'Bank Transfer' },
      },
    ],
    platformLinks: [
      {
        key: 'google-play',
        badge:
          'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png',
        label: { id: 'Google Play', en: 'Google Play' },
        href: 'https://play.google.com/store',
      },
      {
        key: 'app-store',
        badge:
          'https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83',
        label: { id: 'App Store', en: 'App Store' },
        href: 'https://apps.apple.com/',
      },
    ],
  },
};

window.landingData.signalBoard.pills = [
  { id: 'Login akun', en: 'Account login' },
  { id: 'Verifikasi UID', en: 'UID verification' },
  { id: 'Lacak order', en: 'Order tracking' },
];

window.landingData.updateActions = [
  {
    href: '/topup',
    icon: 'fa-solid fa-bolt',
    tone: 'primary',
    label: { id: 'Buka Store', en: 'Open store' },
  },
  {
    href: '/dashboard',
    icon: 'fa-solid fa-table-columns',
    tone: 'secondary',
    label: { id: 'Buka Dashboard', en: 'Open dashboard' },
  },
  {
    href: '/help',
    icon: 'fa-solid fa-circle-info',
    tone: 'accent',
    label: { id: 'Buka Bantuan', en: 'Open help' },
  },
];

window.landingData.platforms = window.landingData.footer.platformLinks;
window.landingData.socials = window.landingData.footer.socialLinks;

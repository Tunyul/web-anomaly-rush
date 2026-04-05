window.landingData = {
  heroSlides: [
    {
      image: 'assets/brand-hero-portal-v1.webp',
      badge: { id: 'Store resmi', en: 'Official store' },
      title: { id: 'ANOMALY RUSH', en: 'ANOMALY RUSH' },
      body: {
        id: 'Portal resmi untuk update, live store, dan jalur order di dunia Anomaly Rush.',
        en: 'The official portal for updates, the live store, and the order lane inside Anomaly Rush.',
      },
      sceneLabel: { id: 'Yang tersedia', en: 'Available now' },
      sceneTags: [
        { id: 'Update web', en: 'Web updates' },
        { id: 'Top-up resmi', en: 'Official top-up' },
      ],
      rewardLabel: { id: 'Checkout live', en: 'Live checkout' },
      rewardTags: [
        { id: '100 Diamond Pack', en: '100 Diamond Pack' },
        { id: '550 Diamond Pack', en: '550 Diamond Pack' },
      ],
      panelLabel: { id: 'Ringkasan', en: 'Overview' },
      panelMeta: { id: 'Versi aktif', en: 'Active version' },
      brief: [
        { label: { id: 'Versi', en: 'Version' }, value: '1.6.0-beta.3' },
        { label: { id: 'Store', en: 'Store' }, value: { id: '2 paket live', en: '2 live packs' } },
        {
          label: { id: 'Aturan', en: 'Rule' },
          value: { id: 'UID wajib', en: 'UID required' },
        },
      ],
      alertLabel: { id: 'Update 5 April', en: 'April 5 update' },
      alertTitle: {
        id: 'Shell portal diperluas ke halaman utama',
        en: 'Portal shells expanded to the core pages',
      },
      alertBody: {
        id: 'Login, dashboard, top up, dan admin sekarang ikut fondasi UI yang sama tanpa memutus alur akun dan checkout.',
        en: 'Login, dashboard, top up, and admin now use the same UI foundation without breaking the account and checkout flows.',
      },
    },
    {
      image: 'assets/brand-hero-command-v1.webp',
      badge: { id: 'Akun dan order', en: 'Account and orders' },
      title: { id: 'AKUN & ORDER', en: 'ACCOUNT FLOW' },
      body: {
        id: 'Login untuk melihat UID, wallet, status order, dan riwayat pembayaran dari akun yang sama.',
        en: 'Sign in to view the UID, wallet, order status, and payment history from the same account.',
      },
      sceneLabel: { id: 'Yang dipantau', en: 'What you track' },
      sceneTags: [
        { id: 'UID', en: 'UID' },
        { id: 'Wallet', en: 'Wallet' },
      ],
      rewardLabel: { id: 'Di dashboard', en: 'In the dashboard' },
      rewardTags: [
        { id: 'Receipt', en: 'Receipt' },
        { id: 'Status', en: 'Status' },
        { id: 'Bantuan', en: 'Help' },
      ],
      panelLabel: { id: 'Akun', en: 'Account' },
      panelMeta: { id: 'Jejak order', en: 'Order trail' },
      brief: [
        { label: { id: 'Login', en: 'Login' }, value: { id: 'Wajib', en: 'Required' } },
        {
          label: { id: 'Riwayat', en: 'History' },
          value: { id: 'Tetap di akun', en: 'Stays in account' },
        },
        {
          label: { id: 'Bantuan', en: 'Help' },
          value: { id: 'Dekat dengan order', en: 'Close to the order' },
        },
      ],
      alertLabel: { id: 'Catatan', en: 'Note' },
      alertTitle: {
        id: 'Order dan review tetap satu jalur',
        en: 'Orders and review stay in one path',
      },
      alertBody: {
        id: 'Status order tetap menempel ke akun yang sama.',
        en: 'Order status stays tied to the same account.',
      },
    },
  ],
  updateSpotlight: {
    badge: { id: 'Update web', en: 'Web update' },
    version: '1.6.0-beta.3',
    date: '2026.04.05',
    title: {
      id: 'Versi 1.6.0-beta.3',
      en: 'Version 1.6.0-beta.3',
    },
    body: {
      id: 'Versi ini memperluas fondasi UI baru ke halaman akun, store, admin, dan docs sambil menjaga checkout tetap pada paket aktif.',
      en: 'This version expands the new UI foundation to account, store, admin, and docs pages while keeping checkout limited to active packs.',
    },
    metrics: [
      {
        label: { id: 'Navigasi', en: 'Navigation' },
        value: { id: 'Lebih stabil', en: 'More stable' },
      },
      {
        label: { id: 'Checkout live', en: 'Live checkout' },
        value: { id: '2 paket aktif', en: '2 active packs' },
      },
      {
        label: { id: 'Bahasa halaman', en: 'Page copy' },
        value: { id: 'Lebih luas dan jelas', en: 'Broader and clearer' },
      },
    ],
    points: [
      {
        id: 'landing, docs, login, dashboard, top up, dan admin kini memakai jalur UI yang sama',
        en: 'landing, docs, login, dashboard, top up, and admin now share the same UI lane',
      },
      {
        id: 'install kini langsung menyinkronkan asset vendor browser',
        en: 'install now syncs browser vendor assets automatically',
      },
      {
        id: 'dev loop baru sudah diputus agar rebuild lokal kembali stabil',
        en: 'the new dev loop has been cut so local rebuilds stay stable again',
      },
    ],
  },
  commandDeck: {
    kicker: { id: 'Jalur portal', en: 'Portal lanes' },
    version: '1.6.0-beta.3',
    date: '2026.04.05',
    title: {
      id: 'Satu portal, tiga jalur yang lebih jelas.',
      en: 'One portal, three clearer lanes.',
    },
    body: {
      id: 'Store, akun, dan bantuan sekarang dipisah lebih tegas tanpa memutus alur order.',
      en: 'Store, account, and help are now separated more clearly without breaking the order flow.',
    },
    versionLabel: { id: 'Rilis aktif', en: 'Active release' },
    checksLabel: { id: 'Baseline aktif', en: 'Active baseline' },
    checks: [
      {
        id: 'checkout live tetap dibatasi ke dua paket aktif',
        en: 'live checkout still stays limited to the two active packs',
      },
      {
        id: 'UID aktif tetap wajib sebelum order dibuat',
        en: 'an active UID is still required before an order is created',
      },
      {
        id: 'riwayat order tetap dibaca dari akun yang sama',
        en: 'order history still stays tied to the same account',
      },
    ],
    tabs: [
      {
        id: 'store',
        label: { id: 'Store', en: 'Store' },
        eyebrow: { id: 'Checkout live', en: 'Live checkout' },
        title: {
          id: 'Paket aktif tetap jadi jalur utama pembelian.',
          en: 'The active packs stay as the main purchase lane.',
        },
        body: {
          id: 'Release baru ini menjaga store tetap fokus, pendek, dan jelas sejak layar pertama.',
          en: 'This new release keeps the store focused, shorter, and clearer from the first screen.',
        },
        metrics: [
          {
            label: { id: 'Paket live', en: 'Live packs' },
            value: { id: '2 paket', en: '2 packs' },
          },
          {
            label: { id: 'Mata uang', en: 'Currency' },
            value: 'IDR',
          },
          {
            label: { id: 'Target', en: 'Target' },
            value: { id: 'UID aktif', en: 'Active UID' },
          },
        ],
        bullets: [
          {
            id: 'ringkasan grant dan bonus tetap terlihat dari kartu produk',
            en: 'grant and bonus summaries stay visible from the product cards',
          },
          {
            id: 'produk roadmap tetap dipisah dari checkout aktif',
            en: 'roadmap products still stay separate from active checkout',
          },
        ],
        cta: {
          href: '/topup',
          label: { id: 'Buka store', en: 'Open store' },
        },
      },
      {
        id: 'account',
        label: { id: 'Akun', en: 'Account' },
        eyebrow: { id: 'Jalur order', en: 'Order lane' },
        title: {
          id: 'Dashboard tetap jadi rumah untuk UID, status, dan receipt.',
          en: 'The dashboard stays the home for UID, status, and receipts.',
        },
        body: {
          id: 'Upgrade ini menjaga alur akun tetap tenang sambil menyiapkan fondasi UI yang lebih modular.',
          en: 'This upgrade keeps the account flow calm while preparing a more modular UI foundation.',
        },
        metrics: [
          {
            label: { id: 'Login', en: 'Login' },
            value: { id: 'Wajib', en: 'Required' },
          },
          {
            label: { id: 'Riwayat', en: 'History' },
            value: { id: 'Tetap di akun', en: 'Stays in account' },
          },
          {
            label: { id: 'Refresh', en: 'Refresh' },
            value: { id: 'Lebih stabil', en: 'More stable' },
          },
        ],
        bullets: [
          {
            id: 'session restore dan navigasi dashboard tetap dijaga',
            en: 'session restore and dashboard navigation still stay guarded',
          },
          {
            id: 'jalur akun tetap dekat dengan bantuan dan status order',
            en: 'the account lane stays close to help and order status',
          },
        ],
        cta: {
          href: '/dashboard',
          label: { id: 'Buka dashboard', en: 'Open dashboard' },
        },
      },
      {
        id: 'help',
        label: { id: 'Bantuan', en: 'Help' },
        eyebrow: { id: 'Panduan publik', en: 'Public guidance' },
        title: {
          id: 'Help dan legal sekarang lebih siap dipindai cepat.',
          en: 'Help and legal pages are now easier to scan quickly.',
        },
        body: {
          id: 'Quick nav, action path, matrix, dan FAQ tetap jadi jalur utama saat user butuh bantuan.',
          en: 'Quick nav, action paths, the decision matrix, and FAQ stay as the main lane when users need help.',
        },
        metrics: [
          {
            label: { id: 'Quick nav', en: 'Quick nav' },
            value: { id: '5 anchor', en: '5 anchors' },
          },
          {
            label: { id: 'Action path', en: 'Action path' },
            value: { id: '3 jalur', en: '3 routes' },
          },
          {
            label: { id: 'FAQ', en: 'FAQ' },
            value: { id: 'Tetap aktif', en: 'Still active' },
          },
        ],
        bullets: [
          {
            id: 'halaman help, support, terms, privacy, dan refund tetap satu baseline',
            en: 'help, support, terms, privacy, and refund now stay on one baseline',
          },
          {
            id: 'copy publik dibuat lebih langsung tanpa mengubah boundary launch',
            en: 'public copy is more direct without changing the launch boundary',
          },
        ],
        cta: {
          href: '/help',
          label: { id: 'Buka help', en: 'Open help' },
        },
      },
    ],
  },
  signalBoard: {
    kicker: { id: 'Cara pakai', en: 'How it works' },
    title: {
      id: 'Alur utama',
      en: 'Core flow',
    },
    body: {
      id: 'Masuk akun, verifikasi UID, lalu buat order.',
      en: 'Sign in, verify the UID, then create the order.',
    },
    pills: [
      { id: 'Masuk akun', en: 'Sign in' },
      { id: 'Verifikasi UID', en: 'Verify UID' },
      { id: 'Buat order', en: 'Create order' },
    ],
    lanes: [
      {
        tone: 'lime',
        kicker: { id: 'Langkah 1', en: 'Step 1' },
        state: { id: 'Masuk akun', en: 'Sign in' },
        title: {
          id: 'Akun web menyimpan order dan receipt.',
          en: 'The web account stores orders and receipts.',
        },
        body: {
          id: 'Login membuka store dan dashboard.',
          en: 'Login opens the store and dashboard.',
        },
        items: [
          {
            icon: 'fa-solid fa-user',
            label: { id: 'Akun web', en: 'Web account' },
            value: { id: 'Pemilik order', en: 'Order owner' },
          },
          {
            icon: 'fa-solid fa-table-columns',
            label: { id: 'Dashboard', en: 'Dashboard' },
            value: { id: 'Lihat status order', en: 'View order status' },
          },
          {
            icon: 'fa-solid fa-receipt',
            label: { id: 'Receipt', en: 'Receipt' },
            value: { id: 'Tetap di akun', en: 'Stays in account' },
          },
        ],
      },
      {
        tone: 'cyan',
        kicker: { id: 'Langkah 2', en: 'Step 2' },
        state: { id: 'Verifikasi UID', en: 'Verify UID' },
        title: {
          id: 'Top-up hanya diarahkan ke UID yang benar.',
          en: 'Top-up only routes to the correct UID.',
        },
        body: {
          id: 'UID wajib sebelum checkout dibuka.',
          en: 'A verified UID is required before checkout.',
        },
        items: [
          {
            icon: 'fa-solid fa-id-badge',
            label: { id: 'Target player', en: 'Player target' },
            value: { id: 'Tetap jelas', en: 'Stays explicit' },
          },
          {
            icon: 'fa-solid fa-shield-check',
            label: { id: 'Verifikasi', en: 'Verification' },
            value: { id: 'Wajib sebelum bayar', en: 'Required before payment' },
          },
          {
            icon: 'fa-solid fa-crosshairs',
            label: { id: 'Fulfillment', en: 'Fulfillment' },
            value: { id: 'Masuk ke UID aktif', en: 'Goes to the active UID' },
          },
        ],
      },
      {
        tone: 'gold',
        kicker: { id: 'Langkah 3', en: 'Step 3' },
        state: { id: 'Cek status', en: 'Check status' },
        title: {
          id: 'Order terbaru bisa dicek lagi di dashboard.',
          en: 'The latest order can be checked again in the dashboard.',
        },
        body: {
          id: 'Status order tetap dibaca dari dashboard.',
          en: 'Order status stays readable from the dashboard.',
        },
        items: [
          {
            icon: 'fa-solid fa-credit-card',
            label: { id: 'Pembayaran', en: 'Payment' },
            value: { id: 'Metode resmi', en: 'Official methods' },
          },
          {
            icon: 'fa-solid fa-clock-rotate-left',
            label: { id: 'Status', en: 'Status' },
            value: { id: 'Mudah dicek ulang', en: 'Easy to recheck' },
          },
          {
            icon: 'fa-solid fa-headset',
            label: { id: 'Bantuan', en: 'Help' },
            value: { id: 'Dipakai saat order bermasalah', en: 'Used when an order has an issue' },
          },
        ],
      },
    ],
  },
  updates: [
    {
      icon: 'fa-solid fa-window-maximize',
      tag: { id: 'Web', en: 'Web' },
      title: {
        id: 'Landing dan halaman publik diringkas.',
        en: 'The landing page and public pages were shortened.',
      },
      body: {
        id: 'Landing kini fokus ke update, store, dan bantuan.',
        en: 'The landing page now focuses on updates, the store, and help.',
      },
      date: '2026.04.02',
      href: '/update',
      cta: { id: 'Lihat update', en: 'View updates' },
    },
    {
      icon: 'fa-solid fa-diamond',
      tag: { id: 'Store', en: 'Store' },
      title: {
        id: 'Checkout live hanya menampilkan paket aktif.',
        en: 'Live checkout now shows only active packs.',
      },
      body: {
        id: 'Store resmi tetap dibatasi ke dua paket aktif.',
        en: 'The official store stays limited to the two active packs.',
      },
      date: '2026.04.02',
      href: '/topup',
      cta: { id: 'Buka store', en: 'Open store' },
    },
    {
      icon: 'fa-solid fa-user-shield',
      tag: { id: 'Akun', en: 'Account' },
      title: {
        id: 'Dashboard dan bantuan dibuat lebih jelas.',
        en: 'The dashboard and help pages are clearer now.',
      },
      body: {
        id: 'Akun, UID, wallet, dan riwayat order sekarang lebih mudah dipindai.',
        en: 'Account, UID, wallet, and order history are now easier to scan.',
      },
      date: '2026.04.02',
      href: '/dashboard',
      cta: { id: 'Buka dashboard', en: 'Open dashboard' },
    },
  ],
  cta: {
    kicker: { id: 'Akses utama', en: 'Main access' },
    title: {
      id: 'Masuk ke store, lalu lanjutkan order dari dashboard.',
      en: 'Open the store, then continue the order trail from the dashboard.',
    },
    body: {
      id: 'Landing dipakai untuk memahami jalur resmi. Store dipakai untuk membuat order. Dashboard dipakai untuk membaca status akhirnya.',
      en: 'Use the landing page to understand the official lane, the store to create the order, and the dashboard to read the final status.',
    },
    pills: [
      { id: 'Official checkout', en: 'Official checkout' },
      { id: 'UID verified delivery', en: 'UID verified delivery' },
      { id: 'Dashboard-linked status', en: 'Dashboard-linked status' },
    ],
    primary: {
      href: '/topup',
      icon: 'fa-solid fa-bolt',
      label: { id: 'Buka Store', en: 'Open Store' },
    },
    secondary: {
      href: '/login',
      icon: 'fa-solid fa-right-to-bracket',
      label: { id: 'Masuk Akun', en: 'Sign In' },
    },
  },
  footer: {
    tagline: {
      id: 'Portal resmi dan pusat top-up Anomaly Rush',
      en: 'Official portal and top-up center for Anomaly Rush',
    },
    summary: {
      id: 'Baca update web, buka store resmi, lalu cek status order dari satu tempat.',
      en: 'Read web updates, open the official store, and check order status from one place.',
    },
    socialLabel: {
      id: 'Sosial',
      en: 'Social',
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
      en: 'Download game',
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
      { id: 'Update web', en: 'Web updates' },
      { id: 'Store resmi', en: 'Official store' },
      { id: 'Dashboard akun', en: 'Account dashboard' },
      { id: 'Bantuan', en: 'Help' },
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

window.landingData.socials = window.landingData.footer.socialLinks;

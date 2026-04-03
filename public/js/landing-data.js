window.landingData = {
  heroSlides: [
    {
      image: 'assets/brand-hero-portal-v1.webp',
      badge: { id: 'Store resmi', en: 'Official store' },
      title: { id: 'ANOMALY RUSH', en: 'ANOMALY RUSH' },
      body: {
        id: 'Store, update, dan bantuan resmi ada di satu tempat.',
        en: 'The store, updates, and official help now live in one place.',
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
        { label: { id: 'Versi', en: 'Version' }, value: '1.5.0-beta.3' },
        { label: { id: 'Store', en: 'Store' }, value: { id: '2 paket live', en: '2 live packs' } },
        {
          label: { id: 'Aturan', en: 'Rule' },
          value: { id: 'UID wajib', en: 'UID required' },
        },
      ],
      alertLabel: { id: 'Update 2 April', en: 'April 2 update' },
      alertTitle: { id: 'Halaman dibuat lebih ringkas', en: 'Pages are now more compact' },
      alertBody: {
        id: 'Langkah utama sekarang lebih cepat terlihat dari layar pertama.',
        en: 'The main steps now show up faster from the first screen.',
      },
    },
    {
      image: 'assets/brand-hero-command-v1.webp',
      badge: { id: 'Akun dan order', en: 'Account and orders' },
      title: { id: 'AKUN DAN ORDER', en: 'ACCOUNT AND ORDERS' },
      body: {
        id: 'Login untuk melihat UID, status order, dan riwayat pembayaran.',
        en: 'Sign in to view UID, order status, and payment history.',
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
    version: '1.5.0-beta.3',
    date: '2026.04.02',
    title: {
      id: 'Ringkasan versi 1.5.0-beta.3',
      en: 'Version 1.5.0-beta.3 summary',
    },
    body: {
      id: 'Versi ini merapikan halaman publik, memperhalus perpindahan, dan menjaga checkout tetap ke paket aktif.',
      en: 'This version tightens public pages, smooths transitions, and keeps checkout on active packs only.',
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
        value: { id: 'Lebih singkat', en: 'Shorter and clearer' },
      },
    ],
    points: [
      {
        id: 'landing sekarang fokus ke update, store resmi, dan bantuan',
        en: 'the landing page now focuses on updates, the official store, and help',
      },
      {
        id: 'checkout live dibatasi ke dua paket aktif',
        en: 'live checkout is limited to the two active packs',
      },
      {
        id: 'dashboard dan help memakai copy yang lebih langsung',
        en: 'the dashboard and help pages now use more direct copy',
      },
    ],
  },
  signalBoard: {
    kicker: { id: 'Cara pakai', en: 'How it works' },
    title: {
      id: 'Alur utama portal',
      en: 'Core portal flow',
    },
    body: {
      id: 'Masuk akun, verifikasi UID, lalu buat order dari store resmi.',
      en: 'Sign in, verify the UID, then create an order from the official store.',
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
          id: 'Login membuka store, dashboard, dan riwayat pembayaran.',
          en: 'Login opens the store, dashboard, and payment history.',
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
          id: 'UID harus terhubung dan terverifikasi sebelum checkout dibuka.',
          en: 'UID must be linked and verified before checkout opens.',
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
          id: 'Status pembayaran dan review manual tetap dibaca dari akun yang sama.',
          en: 'Payment status and manual review stay readable from the same account.',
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
        id: 'Halaman depan sekarang fokus ke update, store, dan bantuan.',
        en: 'The front page now focuses on updates, the store, and help.',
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
        id: 'Store resmi saat ini dibatasi ke dua paket yang aktif.',
        en: 'The official store is currently limited to the two active packs.',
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
      id: 'Buka store atau dashboard.',
      en: 'Open the store or dashboard.',
    },
    body: {
      id: 'Store dipakai untuk membuat order, dashboard dipakai untuk mengecek statusnya.',
      en: 'Use the store to create an order and the dashboard to check its status.',
    },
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

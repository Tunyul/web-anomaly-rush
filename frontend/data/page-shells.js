const pageShells = {
  login: {
    tone: 'amber',
    surface: 'embedded',
    kicker: { id: 'Jalur akses', en: 'Access lane' },
    release: {
      label: { id: 'Build', en: 'Build' },
      value: '1.6.0-beta.3',
    },
    title: {
      id: 'Masuk sekali. Store, dashboard, dan order tetap ke akun yang sama.',
      en: 'Sign in once. The store, dashboard, and order trail stay on the same account.',
    },
    body: {
      id: 'Halaman ini sekarang dipersempit ke jalur inti: buka sesi, lanjut ke top up, lalu cek hasilnya di dashboard.',
      en: 'This page is now reduced to the core path: open the session, continue to top up, then confirm the result in the dashboard.',
    },
    pills: [
      { icon: 'fa-solid fa-key', label: { id: 'Akses akun', en: 'Account access' } },
      { icon: 'fa-solid fa-id-card', label: { id: 'UID tertaut', en: 'Linked UID' } },
      { icon: 'fa-solid fa-receipt', label: { id: 'Jejak order', en: 'Order trail' } },
    ],
    actions: [
      {
        href: '/topup',
        icon: 'fa-solid fa-diamond',
        label: { id: 'Buka store', en: 'Open store' },
        tone: 'primary',
      },
      {
        href: '/help',
        icon: 'fa-solid fa-circle-info',
        label: { id: 'Bantuan', en: 'Help' },
        tone: 'neutral',
      },
    ],
    cards: [
      {
        kicker: { id: 'Sebelum checkout', en: 'Before checkout' },
        title: {
          id: 'Login tetap wajib',
          en: 'Login stays required',
        },
        body: {
          id: 'Store resmi tidak dibuka sebagai akses anonim. Semua receipt tetap menempel ke akun ini.',
          en: 'The official store is not opened as anonymous access. Every receipt stays attached to this account.',
        },
        points: [
          { id: 'redirect aman ke dashboard', en: 'safe redirect to dashboard' },
          { id: 'session restore tetap aktif', en: 'session restore stays active' },
        ],
      },
      {
        kicker: { id: 'Sesudah pembayaran', en: 'After payment' },
        title: {
          id: 'Dashboard jadi pusat status',
          en: 'The dashboard becomes the status hub',
        },
        body: {
          id: 'UID, wallet, dan order terbaru tetap dipantau dari panel akun yang sama.',
          en: 'UID, wallet, and the latest order stay visible from the same account panel.',
        },
        points: [
          { id: 'riwayat tidak pecah', en: 'history does not fragment' },
          { id: 'bantuan tetap dekat', en: 'help stays close' },
        ],
      },
      {
        kicker: { id: 'Batas support', en: 'Support boundary' },
        title: {
          id: 'Masalah order pindah ke help',
          en: 'Order issues move to help',
        },
        body: {
          id: 'Gunakan help dan support jika hasil pembayaran atau grant tidak sesuai.',
          en: 'Use help and support when payment or grant results do not match.',
        },
        points: [
          { id: 'order ID tetap kunci utama', en: 'order ID remains the main key' },
          { id: 'jalur refund tetap terpisah', en: 'the refund path remains separate' },
        ],
      },
    ],
    status: {
      label: { id: 'Baseline aktif', en: 'Active baseline' },
      title: {
        id: 'Satu akun untuk login, UID, dan top up',
        en: 'One account for login, UID, and top up',
      },
      body: {
        id: 'Perubahan UI baru dipasang tanpa memutus auth flow yang sudah hidup.',
        en: 'The new UI layer lands without breaking the live auth flow.',
      },
      items: [
        {
          label: { id: 'Session', en: 'Session' },
          value: { id: 'Web account', en: 'Web account' },
        },
        {
          label: { id: 'Next', en: 'Next' },
          value: { id: 'Dashboard atau Top Up', en: 'Dashboard or Top Up' },
        },
        { label: { id: 'Gate', en: 'Gate' }, value: { id: 'UID verified', en: 'Verified UID' } },
      ],
    },
    signal: {
      label: { id: 'Catatan build', en: 'Build note' },
      title: {
        id: 'Panel kiri sekarang dipakai sebagai ringkasan jalur, bukan dekorasi kosong.',
        en: 'The left panel is now used as route summary instead of decorative filler.',
      },
      body: {
        id: 'Form login tetap murni dan fokus pada aksi utama.',
        en: 'The login form stays plain and focused on the main action.',
      },
    },
  },
  dashboard: {
    tone: 'lime',
    kicker: { id: 'Jalur akun', en: 'Account lane' },
    release: {
      label: { id: 'Build', en: 'Build' },
      value: '1.6.0-beta.3',
    },
    title: {
      id: 'Pantau UID, wallet, dan order tanpa pindah jalur.',
      en: 'Track UID, wallet, and orders without leaving the lane.',
    },
    body: {
      id: 'Dashboard sekarang punya ringkasan yang lebih cepat dipindai sebelum Anda masuk ke detail akun dan riwayat transaksi.',
      en: 'The dashboard now has a faster-scanning summary before you move into account details and transaction history.',
    },
    pills: [
      { icon: 'fa-solid fa-id-card', label: { id: 'UID verified', en: 'Verified UID' } },
      { icon: 'fa-solid fa-wallet', label: { id: 'Wallet', en: 'Wallet' } },
      { icon: 'fa-solid fa-clock-rotate-left', label: { id: 'Order trail', en: 'Order trail' } },
    ],
    actions: [
      {
        href: '/topup',
        icon: 'fa-solid fa-diamond',
        label: { id: 'Buka top up', en: 'Open top up' },
        tone: 'primary',
      },
      {
        href: '/help',
        icon: 'fa-solid fa-circle-info',
        label: { id: 'Buka help', en: 'Open help' },
        tone: 'neutral',
      },
    ],
    cards: [
      {
        kicker: { id: 'Akun & UID', en: 'Account & UID' },
        title: {
          id: 'Akun menyimpan seluruh jejak order',
          en: 'The account keeps the full order trail',
        },
        body: {
          id: 'UID, wallet, receipt, dan status tetap dibaca dari panel akun ini.',
          en: 'UID, wallet, receipts, and status stay readable from this account panel.',
        },
        points: [
          { id: 'login memegang kepemilikan order', en: 'the login owns the order trail' },
          { id: 'UID verified membuka checkout', en: 'a verified UID unlocks checkout' },
        ],
      },
      {
        kicker: { id: 'Status store', en: 'Store status' },
        title: {
          id: 'Store tetap dibatasi ke paket aktif',
          en: 'The store stays limited to active packs',
        },
        body: {
          id: 'Checkout live saat ini membuka empat paket gems dan tiga bundle resmi dari katalog game.',
          en: 'Live checkout now opens four gems packs and three official bundles from the game catalog.',
        },
        points: [
          { id: '4 paket gems live', en: '4 live gems packs' },
          { id: '3 bundle resmi', en: '3 official bundles' },
        ],
      },
      {
        kicker: { id: 'Help & policy', en: 'Help & policy' },
        title: {
          id: 'Support dipakai saat hasil order tidak sesuai',
          en: 'Support is used when order results do not match',
        },
        body: {
          id: 'Halaman help, support, dan policy sekarang lebih pendek dan langsung ke alur eskalasi.',
          en: 'Help, support, and policy pages are now shorter and tied directly to the escalation path.',
        },
        points: [
          { id: 'receipt tetap di akun yang sama', en: 'receipts stay in the same account' },
          {
            id: 'manual review hanya bila bukti menuntutnya',
            en: 'manual review happens only when evidence requires it',
          },
        ],
      },
    ],
    status: {
      label: { id: 'Fokus panel', en: 'Panel focus' },
      title: {
        id: 'Header baru jadi ringkasan, data inti tetap di panel lama',
        en: 'The new header becomes the summary while core data stays in the legacy panels',
      },
      body: {
        id: 'Binding UID, wallet, dan transaction list tetap berjalan di selector lama.',
        en: 'UID, wallet, and transaction list bindings keep running on the legacy selectors.',
      },
      items: [
        { label: { id: 'Route', en: 'Route' }, value: { id: 'Dashboard', en: 'Dashboard' } },
        {
          label: { id: 'Store', en: 'Store' },
          value: { id: '7 produk live', en: '7 live products' },
        },
        { label: { id: 'Support', en: 'Support' }, value: { id: 'Docs aktif', en: 'Docs live' } },
      ],
    },
    signal: {
      label: { id: 'Prinsip', en: 'Principle' },
      title: {
        id: 'Shell baru tidak mengganti node yang dipakai runtime dashboard.',
        en: 'The new shell does not replace the nodes used by the dashboard runtime.',
      },
      body: {
        id: 'Perubahan visual dilakukan di atas alur data yang sudah stabil.',
        en: 'Visual changes are layered on top of the already stable data flow.',
      },
    },
  },
  topup: {
    tone: 'sky',
    kicker: { id: 'Checkout live', en: 'Live checkout' },
    release: {
      label: { id: 'Build', en: 'Build' },
      value: '1.6.0-beta.3',
    },
    title: {
      id: 'Store resmi dipersempit ke paket aktif dan UID terverifikasi.',
      en: 'The official store is narrowed to active packs and verified UID.',
    },
    body: {
      id: 'Bagian atas halaman sekarang merangkum aturan utama lebih cepat sebelum user memilih paket dan pembayaran.',
      en: 'The page top now summarizes the core rules faster before users pick a package and payment method.',
    },
    pills: [
      { icon: 'fa-solid fa-bolt', label: { id: '7 produk live', en: '7 live products' } },
      { icon: 'fa-solid fa-id-card', label: { id: 'UID wajib', en: 'UID required' } },
      { icon: 'fa-solid fa-receipt', label: { id: 'Order tersimpan', en: 'Order saved' } },
    ],
    actions: [
      {
        href: '/dashboard',
        icon: 'fa-solid fa-table-columns',
        label: { id: 'Buka dashboard', en: 'Open dashboard' },
        tone: 'neutral',
      },
      {
        href: '/help',
        icon: 'fa-solid fa-circle-info',
        label: { id: 'Buka help', en: 'Open help' },
        tone: 'warning',
      },
    ],
    cards: [
      {
        kicker: { id: 'Store live', en: 'Live store' },
        title: { id: '7 produk aktif', en: '7 active products' },
        body: {
          id: 'Checkout live saat ini membuka 4 paket gems dan 3 bundle resmi dari source of truth game.',
          en: 'Live checkout currently opens 4 gems packs and 3 official bundles from the game source of truth.',
        },
        points: [
          {
            id: 'gems dan bundle tetap dipisah jelas',
            en: 'gems and bundles stay clearly separated',
          },
          {
            id: 'semua SKU live mengikuti katalog game',
            en: 'every live SKU follows the game catalog',
          },
        ],
      },
      {
        kicker: { id: 'Target akun', en: 'Account target' },
        title: {
          id: 'Setiap order tetap ke UID aktif',
          en: 'Every order stays on the active UID',
        },
        body: {
          id: 'Login, verifikasi UID, lalu bayar. Receipt dan status tetap dibaca dari akun yang sama.',
          en: 'Sign in, verify UID, then pay. Receipts and status stay readable from the same account.',
        },
        points: [
          { id: 'login wajib', en: 'login required' },
          { id: 'UID verified jadi gerbang', en: 'verified UID becomes the gate' },
        ],
      },
      {
        kicker: { id: 'Update web', en: 'Web update' },
        title: { id: 'Fondasi UI baru', en: 'New UI foundation' },
        body: {
          id: 'Shell baru dipasang tanpa mengganti selector utama yang dipakai checkout runtime.',
          en: 'The new shell lands without replacing the main selectors used by the checkout runtime.',
        },
        points: [
          { id: 'ringkasan lebih cepat dipindai', en: 'the summary scans faster' },
          { id: 'binding lama tetap aman', en: 'legacy bindings stay safe' },
        ],
      },
    ],
    status: {
      label: { id: 'Aturan aktif', en: 'Active rules' },
      title: {
        id: 'Top up hanya lewat akun valid dan UID yang lolos verifikasi',
        en: 'Top up runs only through a valid account and verified UID',
      },
      body: {
        id: 'Area produk, metode pembayaran, dan order card lama tetap dipakai sebagai jalur transaksi.',
        en: 'The existing product area, payment methods, and order card still act as the transaction path.',
      },
      items: [
        { label: { id: 'Currency', en: 'Currency' }, value: 'IDR' },
        {
          label: { id: 'Mode', en: 'Mode' },
          value: { id: 'Official checkout', en: 'Official checkout' },
        },
        { label: { id: 'Next', en: 'Next' }, value: { id: 'Portal Pass', en: 'Portal Pass' } },
      ],
    },
    signal: {
      label: { id: 'Catatan runtime', en: 'Runtime note' },
      title: {
        id: 'Shell baru dipasang di atas halaman, bukan di dalam grid interaktif.',
        en: 'The new shell sits above the page, not inside the interactive grid.',
      },
      body: {
        id: 'Event product selection, payment, dan simulate tetap di-handle runtime lama.',
        en: 'Product selection, payment, and simulate events are still handled by the legacy runtime.',
      },
    },
  },
  admin: {
    tone: 'emerald',
    kicker: { id: 'Jalur admin', en: 'Admin lane' },
    release: {
      label: { id: 'Build', en: 'Build' },
      value: '1.6.0-beta.3',
    },
    title: {
      id: 'Pantau user, order, dan audit stream dari satu panel operasi.',
      en: 'Monitor users, orders, and the audit stream from one operations panel.',
    },
    body: {
      id: 'Halaman admin sekarang ikut baseline portal yang sama: nav bersama, footer bersama, i18n, motion, dan shell ringkasan baru.',
      en: 'The admin page now joins the same portal baseline: shared nav, shared footer, i18n, motion, and a new summary shell.',
    },
    pills: [
      { icon: 'fa-solid fa-shield-halved', label: { id: 'Admin role', en: 'Admin role' } },
      { icon: 'fa-solid fa-receipt', label: { id: 'Order monitor', en: 'Order monitor' } },
      { icon: 'fa-solid fa-timeline', label: { id: 'Audit stream', en: 'Audit stream' } },
    ],
    actions: [
      {
        href: '/dashboard',
        icon: 'fa-solid fa-table-columns',
        label: { id: 'Buka dashboard', en: 'Open dashboard' },
        tone: 'neutral',
      },
      {
        href: '/topup',
        icon: 'fa-solid fa-diamond',
        label: { id: 'Buka top up', en: 'Open top up' },
        tone: 'primary',
      },
    ],
    cards: [
      {
        kicker: { id: 'Order stream', en: 'Order stream' },
        title: {
          id: 'Filter status tetap di depan',
          en: 'Status filters stay in front',
        },
        body: {
          id: 'Panel transaksi tetap dipakai untuk memantau order live, payment link, dan simulasi dev.',
          en: 'The transaction panel still monitors live orders, payment links, and dev simulation.',
        },
        points: [
          {
            id: 'pending dan manual review cepat dipilah',
            en: 'pending and manual review are split quickly',
          },
          { id: 'pagination order sekarang tampil', en: 'order pagination is now visible' },
        ],
      },
      {
        kicker: { id: 'User control', en: 'User control' },
        title: {
          id: 'User terbaru tetap dekat dengan wallet dan UID',
          en: 'Recent users stay close to wallet and UID state',
        },
        body: {
          id: 'Aksi copy email dan toggle active tetap dijaga di tabel user.',
          en: 'Copy-email and toggle-active actions stay preserved in the user table.',
        },
        points: [
          { id: 'status active lebih jelas', en: 'active state is clearer' },
          { id: 'UID verified tetap terlihat', en: 'UID verified stays visible' },
        ],
      },
      {
        kicker: { id: 'Audit trail', en: 'Audit trail' },
        title: {
          id: 'Audit log tetap jadi jalur penelusuran terakhir',
          en: 'The audit log stays as the last tracing lane',
        },
        body: {
          id: 'Load more dan preview perubahan tetap dipakai untuk memeriksa efek tindakan admin.',
          en: 'Load more and change previews still help inspect admin-side effects.',
        },
        points: [
          { id: 'timeline lebih mudah dipindai', en: 'the timeline is easier to scan' },
          {
            id: 'bahasa halaman ikut i18n portal',
            en: 'the page language now follows portal i18n',
          },
        ],
      },
    ],
    status: {
      label: { id: 'Baseline aktif', en: 'Active baseline' },
      title: {
        id: 'Admin sekarang memakai fondasi portal yang sama dengan halaman publik.',
        en: 'Admin now uses the same portal foundation as the public pages.',
      },
      body: {
        id: 'Nav bersama, footer bersama, dan build UI baru dipasang tanpa memutus fetch admin yang sudah ada.',
        en: 'The shared nav, shared footer, and new UI build land without breaking the existing admin fetch flow.',
      },
      items: [
        { label: { id: 'Auth', en: 'Auth' }, value: { id: 'Admin only', en: 'Admin only' } },
        {
          label: { id: 'Data', en: 'Data' },
          value: { id: 'UID, wallet, order', en: 'UID, wallet, order' },
        },
        { label: { id: 'Audit', en: 'Audit' }, value: { id: 'Live stream', en: 'Live stream' } },
      ],
    },
    signal: {
      label: { id: 'Prinsip', en: 'Principle' },
      title: {
        id: 'Perbaikan admin difokuskan ke baseline dan operasional, bukan kosmetik acak.',
        en: 'The admin fix is focused on baseline and operations, not random cosmetics.',
      },
      body: {
        id: 'Halaman sekarang konsisten dengan runtime portal lain dan tidak lagi setengah terputus dari asset bersama.',
        en: 'The page is now consistent with the other portal runtimes and is no longer half-detached from the shared assets.',
      },
    },
  },
};

export default pageShells;

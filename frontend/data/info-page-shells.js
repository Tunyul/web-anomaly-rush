const infoPageShells = {
  help: {
    hero: {
      kicker: 'Bantuan',
      title: 'Pusat Bantuan',
      copy: 'Ikuti jalur resmi: login, verifikasi UID, buat order, cek detail order, lalu eskalasi hanya bila hasil tidak cocok.',
      pills: [
        { icon: 'fa-solid fa-right-to-bracket', label: 'Masuk Akun' },
        { icon: 'fa-solid fa-id-card', label: 'Verifikasi UID' },
        { icon: 'fa-solid fa-bag-shopping', label: 'Buat Order' },
      ],
      status: {
        label: 'Informasi Layanan',
        summary: 'Jalur bantuan aktif',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Bantuan dipakai untuk mismatch pembayaran, grant, atau order trail yang tidak sinkron dengan akun Anda.',
        items: [
          {
            label: 'Email',
            value: 'Belum tersedia',
            attr: 'data-launch-support-email',
            tag: 'span',
          },
          {
            label: 'Jam',
            value: 'Belum tersedia',
            attr: 'data-launch-support-hours',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'chips',
        title: 'Layanan aktif',
        containerAttr: 'data-launch-chip-list',
        chips: ['Anomaly Rush', 'Order tracking', 'Verifikasi UID wajib', 'Login wajib'],
      },
      {
        type: 'summary',
        title: 'Kontak',
        items: [
          { label: 'Email', value: 'Belum tersedia', attr: 'data-launch-support-email', tag: 'a' },
          {
            label: 'Jam',
            value: 'Belum tersedia',
            attr: 'data-launch-support-hours',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/support', label: 'Support' },
          { href: '/terms', label: 'Ketentuan' },
          { href: '/privacy', label: 'Privasi' },
          { href: '/refund', label: 'Refund' },
        ],
      },
    ],
  },
  privacy: {
    hero: {
      kicker: 'Privasi',
      title: 'Kebijakan Privasi',
      copy: 'Data dipakai secukupnya untuk login, mengaitkan UID, menyimpan order, dan menelusuri audit transaksi resmi.',
      pills: [
        { icon: 'fa-solid fa-user', label: 'Akun' },
        { icon: 'fa-solid fa-id-card', label: 'UID' },
        { icon: 'fa-solid fa-receipt', label: 'Order' },
      ],
      status: {
        label: 'Ringkasan privasi',
        summary: 'Pemakaian data aktif',
        summaryAttr: 'data-launch-legal-status',
        copy: 'Portal ini tidak memakai data akun untuk grant dari frontend. Seluruh fulfillment tetap dibaca dan dicatat dari backend.',
        items: [
          {
            label: 'Market',
            value: 'Belum tersedia',
            attr: 'data-launch-primary-market',
            tag: 'strong',
          },
          {
            label: 'Support',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'summary',
        title: 'Kontak',
        items: [
          { label: 'Email', value: 'Belum tersedia', attr: 'data-launch-support-email', tag: 'a' },
          {
            label: 'Channel',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
          {
            label: 'Jam',
            value: 'Belum tersedia',
            attr: 'data-launch-support-hours',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'summary',
        title: 'Layanan aktif',
        items: [
          {
            label: 'Market',
            value: 'Belum tersedia',
            attr: 'data-launch-primary-market',
            tag: 'strong',
          },
          {
            label: 'Mata uang',
            value: 'Belum tersedia',
            attr: 'data-launch-currencies',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/terms', label: 'Ketentuan' },
          { href: '/refund', label: 'Refund' },
          { href: '/help', label: 'Bantuan' },
          { href: '/support', label: 'Support' },
        ],
      },
    ],
  },
  refund: {
    hero: {
      kicker: 'Refund',
      title: 'Kebijakan Refund',
      copy: 'Refund tidak otomatis. Keputusan hanya diambil dari bukti pembayaran, state order, dan hasil review.',
      pills: [
        { icon: 'fa-solid fa-clipboard-check', label: 'Review' },
        { icon: 'fa-solid fa-credit-card', label: 'Payment' },
        { icon: 'fa-solid fa-gift', label: 'Grant' },
      ],
      status: {
        label: 'Review order',
        summary: 'Review aktif',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Order yang sudah dibayar hanya direview bila payment, grant, dan state akhir tidak saling cocok.',
        items: [
          {
            label: 'Support',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
          {
            label: 'Pembayaran',
            value: 'Belum tersedia',
            attr: 'data-launch-payment-methods',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'summary',
        title: 'Kontak',
        items: [
          {
            label: 'Channel',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
          {
            label: 'Jam',
            value: 'Belum tersedia',
            attr: 'data-launch-support-hours',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'summary',
        title: 'Layanan aktif',
        items: [
          {
            label: 'Market',
            value: 'Belum tersedia',
            attr: 'data-launch-primary-market',
            tag: 'strong',
          },
          { label: 'Game', value: 'Belum tersedia', attr: 'data-launch-games', tag: 'strong' },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/terms', label: 'Ketentuan' },
          { href: '/privacy', label: 'Privasi' },
          { href: '/help', label: 'Bantuan' },
          { href: '/support', label: 'Support' },
        ],
      },
    ],
  },
  support: {
    hero: {
      kicker: 'Dukungan',
      title: 'Bantuan Transaksi',
      copy: 'Gunakan halaman ini untuk masalah order, pembayaran, grant, atau akses akun yang tidak selesai lewat jalur biasa.',
      pills: [
        { icon: 'fa-solid fa-credit-card', label: 'Pembayaran' },
        { icon: 'fa-solid fa-gift', label: 'Grant' },
        { icon: 'fa-solid fa-user-shield', label: 'Akses akun' },
      ],
      status: {
        label: 'Kontak Bantuan',
        summary: 'Support aktif',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Siapkan order ID, UID, nominal, dan bukti pembayaran sebelum membuat eskalasi.',
        items: [
          {
            label: 'Email',
            value: 'Belum tersedia',
            attr: 'data-launch-support-email',
            tag: 'span',
          },
          {
            label: 'Jam',
            value: 'Belum tersedia',
            attr: 'data-launch-support-hours',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'summary',
        title: 'Layanan aktif',
        items: [
          {
            label: 'Market',
            value: 'Belum tersedia',
            attr: 'data-launch-primary-market',
            tag: 'strong',
          },
          {
            label: 'Mata uang',
            value: 'Belum tersedia',
            attr: 'data-launch-currencies',
            tag: 'strong',
          },
          {
            label: 'Pembayaran',
            value: 'Belum tersedia',
            attr: 'data-launch-payment-methods',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'summary',
        title: 'Status layanan',
        items: [
          {
            label: 'Channel',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
          {
            label: 'Legal',
            value: 'Belum tersedia',
            attr: 'data-launch-legal-status',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/help', label: 'Bantuan' },
          { href: '/terms', label: 'Ketentuan' },
          { href: '/privacy', label: 'Privasi' },
          { href: '/refund', label: 'Refund' },
        ],
      },
    ],
  },
  terms: {
    hero: {
      kicker: 'Aturan layanan',
      title: 'Ketentuan Layanan',
      copy: 'Aturan inti untuk akun, UID, checkout resmi, dan eskalasi support.',
      pills: [
        { icon: 'fa-solid fa-right-to-bracket', label: 'Login wajib' },
        { icon: 'fa-solid fa-id-card', label: 'UID wajib' },
        { icon: 'fa-solid fa-shield', label: 'Metode resmi' },
      ],
      status: {
        label: 'Aturan saat ini',
        summary: 'Kontrak layanan aktif',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Checkout resmi hanya dipakai oleh akun web yang valid dan UID yang sudah lolos verifikasi.',
        items: [
          { label: 'UID', value: 'Wajib', attr: 'data-launch-uid-verification', tag: 'strong' },
          {
            label: 'Guest checkout',
            value: 'Login wajib',
            attr: 'data-launch-guest-checkout',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'summary',
        title: 'Layanan aktif',
        items: [
          {
            label: 'Market',
            value: 'Belum tersedia',
            attr: 'data-launch-primary-market',
            tag: 'strong',
          },
          {
            label: 'Mata uang',
            value: 'Belum tersedia',
            attr: 'data-launch-currencies',
            tag: 'strong',
          },
          {
            label: 'Pembayaran',
            value: 'Belum tersedia',
            attr: 'data-launch-payment-methods',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'summary',
        title: 'Kontak',
        items: [
          { label: 'Email', value: 'Belum tersedia', attr: 'data-launch-support-email', tag: 'a' },
          {
            label: 'Channel',
            value: 'Belum tersedia',
            attr: 'data-launch-support-channel',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/privacy', label: 'Privasi' },
          { href: '/refund', label: 'Refund' },
          { href: '/help', label: 'Bantuan' },
          { href: '/support', label: 'Support' },
        ],
      },
    ],
  },
  blog: {
    hero: {
      kicker: 'Update',
      title: 'Blog & Updates',
      copy: 'Berita terbaru, patch notes, event, dan pengumuman resmi Anomaly Rush.',
      pills: [
        { icon: 'fa-solid fa-newspaper', label: 'Berita' },
        { icon: 'fa-solid fa-calendar', label: 'Event' },
        { icon: 'fa-solid fa-wrench', label: 'Patch Notes' },
      ],
      status: {
        label: 'Info Update',
        summary: 'Update aktif',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Ikuti channel resmi untuk info terbaru seputar gameplay, balance, dan event komunitas.',
        items: [
          {
            label: 'Versi',
            value: 'Belum tersedia',
            attr: 'data-launch-game-version',
            tag: 'strong',
          },
          {
            label: 'Update Terakhir',
            value: 'Belum tersedia',
            attr: 'data-launch-last-update',
            tag: 'strong',
          },
        ],
      },
    },
    sidebar: [
      {
        type: 'chips',
        title: 'Kategori',
        containerAttr: 'data-launch-chip-list',
        chips: ['Gameplay', 'Event', 'Balance', 'Bugfix', 'Community'],
      },
      {
        type: 'summary',
        title: 'Status',
        items: [
          {
            label: 'Versi',
            value: 'Belum tersedia',
            attr: 'data-launch-game-version',
            tag: 'strong',
          },
          {
            label: 'Update',
            value: 'Belum tersedia',
            attr: 'data-launch-last-update',
            tag: 'strong',
          },
        ],
      },
      {
        type: 'links',
        title: 'Halaman terkait',
        links: [
          { href: '/help', label: 'Bantuan' },
          { href: '/support', label: 'Support' },
          { href: '/terms', label: 'Ketentuan' },
          { href: '/privacy', label: 'Privasi' },
        ],
      },
    ],
  },
};

export default infoPageShells;

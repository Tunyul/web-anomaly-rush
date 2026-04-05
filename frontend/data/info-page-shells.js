const infoPageShells = {
  help: {
    hero: {
      kicker: 'Bantuan',
      title: 'Pusat Bantuan',
      copy: 'Ikuti urutan ini: masuk akun, verifikasi UID, buat order, lalu cek dashboard.',
      pills: [
        { icon: 'fa-solid fa-right-to-bracket', label: 'Masuk Akun' },
        { icon: 'fa-solid fa-id-card', label: 'Verifikasi UID' },
        { icon: 'fa-solid fa-bag-shopping', label: 'Buat Order' },
      ],
      status: {
        label: 'Informasi Layanan',
        summary: 'Status Saat Ini',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Pantau status transaksi Anda melalui dashboard. Hubungi kami jika terdapat ketidaksesuaian.',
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
        chips: ['Anomaly Rush', 'IDR', 'Verifikasi UID wajib', 'Login wajib'],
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
      copy: 'Kami menyimpan data yang diperlukan untuk login, order, dan audit transaksi.',
      pills: [
        { icon: 'fa-solid fa-user', label: 'Akun' },
        { icon: 'fa-solid fa-id-card', label: 'UID' },
        { icon: 'fa-solid fa-receipt', label: 'Order' },
      ],
      status: {
        label: 'Ringkasan privasi',
        summary: 'Info saat ini',
        summaryAttr: 'data-launch-legal-status',
        copy: 'Data dipakai seperlunya untuk menjalankan store resmi dan menelusuri transaksi.',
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
      copy: 'Refund tidak otomatis. Klaim diputuskan dari bukti dan hasil review.',
      pills: [
        { icon: 'fa-solid fa-clipboard-check', label: 'Review' },
        { icon: 'fa-solid fa-credit-card', label: 'Payment' },
        { icon: 'fa-solid fa-gift', label: 'Grant' },
      ],
      status: {
        label: 'Review order',
        summary: 'Info saat ini',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Order yang sudah dibayar tetap bisa diperiksa bila hasil pembayaran dan grant tidak sinkron.',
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
      copy: 'Gunakan halaman ini untuk masalah order, pembayaran, grant, atau akses akun.',
      pills: [
        { icon: 'fa-solid fa-credit-card', label: 'Pembayaran' },
        { icon: 'fa-solid fa-gift', label: 'Grant' },
        { icon: 'fa-solid fa-user-shield', label: 'Akses akun' },
      ],
      status: {
        label: 'Kontak Bantuan',
        summary: 'Status Saat Ini',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Mohon siapkan Order ID dan bukti pembayaran agar kami dapat membantu Anda dengan lebih cepat.',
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
      copy: 'Aturan singkat untuk akun, UID, checkout, dan bantuan.',
      pills: [
        { icon: 'fa-solid fa-right-to-bracket', label: 'Login wajib' },
        { icon: 'fa-solid fa-id-card', label: 'UID wajib' },
        { icon: 'fa-solid fa-shield', label: 'Metode resmi' },
      ],
      status: {
        label: 'Aturan saat ini',
        summary: 'Info saat ini',
        summaryAttr: 'data-launch-decision-status',
        copy: 'Checkout dipakai hanya oleh akun web yang valid dan UID yang sudah lolos verifikasi.',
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
};

export default infoPageShells;

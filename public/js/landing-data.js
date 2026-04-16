window.landingData = {
  release: {
    version: '1.6.0-beta.6',
    date: '2026.04.10',
  },
  hero: {
    image: 'assets/background/bg-parallex-1.png',
    brand_image: 'assets/brand/title_game.png',
    character_image: 'assets/characters/run/izan_run0007.png',
    badge: { id: 'Official top up portal', en: 'Official top up portal' },
    title: {
      id: 'Top up resmi Anomaly Rush yang aman dan mudah dilacak.',
      en: 'Official Anomaly Rush top up built for trust.',
    },
    body: {
      id: 'Masuk ke jalur resmi untuk login, lookup akun, verifikasi UID, pilih 7 produk live, lalu lacak order sampai reward selesai diproses backend.',
      en: 'Enter the official lane to sign in, look up the account, verify the UID, choose from 7 live products, then track the order until the reward is completed by the backend.',
    },
    slides: [
      {
        image: 'assets/background/bg-parallex-1.png',
        tone: 'world',
        alt: { id: 'Anomaly Rush world sky', en: 'Anomaly Rush world sky' },
      },
      {
        image: 'assets/ui-reference/bg/bg-shop-2.png',
        tone: 'shop',
        alt: { id: 'Anomaly Rush shop backdrop', en: 'Anomaly Rush shop backdrop' },
      },
      {
        image: 'assets/ui-reference/bg/bg-shop.png',
        tone: 'portal',
        alt: {
          id: 'Anomaly Rush official portal backdrop',
          en: 'Anomaly Rush official portal backdrop',
        },
      },
    ],
    chips: [
      { id: '7 live products', en: '7 live products' },
      { id: 'UID verified checkout', en: 'UID verified checkout' },
      { id: 'Order tracking built in', en: 'Order tracking built in' },
    ],
    actions: [
      {
        href: '/topup',
        icon: 'fa-solid fa-bolt',
        tone: 'primary',
        key: 'topup',
        label: { id: 'Buka katalog top up', en: 'Open top up catalog' },
      },
      {
        href: '/login',
        icon: 'fa-solid fa-right-to-bracket',
        tone: 'secondary',
        key: 'login',
        label: { id: 'Login / lookup akun', en: 'Login / account lookup' },
      },
    ],
    platformLabel: { id: 'Akses cepat', en: 'Quick access' },
    metrics: [
      {
        label: { id: 'Produk live', en: 'Live products' },
        value: { id: '4 gems + 3 bundle', en: '4 gems + 3 bundles' },
      },
      {
        label: { id: 'Metode bayar', en: 'Payment methods' },
        value: { id: 'Card • Apple Pay • GPay • Bank', en: 'Card • Apple Pay • GPay • Bank' },
      },
      {
        label: { id: 'Status order', en: 'Order states' },
        value: { id: 'Created sampai success', en: 'Created through success' },
      },
    ],
    highlights: [
      {
        icon: 'assets/icons/icon_trophy_128x128.png',
        title: { id: 'Official source of truth', en: 'Official source of truth' },
        body: {
          id: 'Product ID, harga, dan grant mengikuti katalog game tanpa perubahan.',
          en: 'Product IDs, pricing, and grants follow the game catalog without changes.',
        },
      },
      {
        icon: 'assets/icons/icon_shield.png',
        title: { id: 'Backend-only fulfillment', en: 'Backend-only fulfillment' },
        body: {
          id: 'Frontend tidak pernah memberi reward. Semua settlement diproses backend.',
          en: 'The frontend never grants rewards. All settlement is processed by the backend.',
        },
      },
      {
        icon: 'assets/icons/icon_boost_96x96.png',
        title: { id: 'Mobile-first clarity', en: 'Mobile-first clarity' },
        body: {
          id: 'CTA utama, value ladder, dan status order tetap mudah dipindai di layar kecil.',
          en: 'Primary CTAs, the value ladder, and order states remain easy to scan on small screens.',
        },
      },
    ],
    panel: {
      kicker: { id: 'Trust before conversion', en: 'Trust before conversion' },
      title: {
        id: 'Checkout terasa resmi karena akun, UID, dan order trail selalu tersambung.',
        en: 'Checkout feels official because the account, UID, and order trail always stay connected.',
      },
      body: {
        id: 'Portal ini mengikuti blueprint resmi: create order di server, payment redirect, webhook verification, dan settlement idempotent tanpa double-credit.',
        en: 'This portal follows the official blueprint: server-side order creation, payment redirect, webhook verification, and idempotent settlement without double credit.',
      },
      bullets: [
        {
          id: 'Harga dan product_id divalidasi di server sebelum order dibuat.',
          en: 'Pricing and product IDs are validated on the server before the order is created.',
        },
        {
          id: 'Duplicate webhook harus berhenti sebagai already_processed.',
          en: 'Duplicate webhooks must stop as already_processed.',
        },
        {
          id: 'Help center menjaga jalur eskalasi tetap jelas bila status order tidak cocok.',
          en: 'The help center keeps the escalation path clear when the order state does not match.',
        },
      ],
      link: {
        href: '/help',
        label: { id: 'Buka bantuan resmi', en: 'Open official help' },
      },
    },
  },
  portalLanes: {
    kicker: { id: 'Value proposition', en: 'Value proposition' },
    title: {
      id: 'Satu surface resmi untuk trust, conversion, dan keterbacaan yang rapi di mobile.',
      en: 'One official surface for trust, conversion, and clean mobile readability.',
    },
    body: {
      id: 'Struktur halaman mengikuti benchmark official game site: hero visual kuat, CTA singkat, trust cue dekat fold atas, dan jalur order yang mudah ditelusuri.',
      en: 'The page structure follows official game site benchmarks: a strong visual hero, concise CTAs, trust cues near the top fold, and an order path that is easy to trace.',
    },
    lanes: [
      {
        eyebrow: { id: 'Official identity', en: 'Official identity' },
        accent: 'world',
        icon: 'fa-solid fa-image',
        title: {
          id: 'Landing terasa seperti brand Anomaly Rush, bukan template SaaS generik.',
          en: 'The landing page feels like Anomaly Rush, not a generic SaaS template.',
        },
        body: {
          id: 'Hero, panel, warna, dan shape language mengambil cue dari asset game, benchmark strategy-game portal, dan screenshot world yang sudah tersedia.',
          en: 'The hero, panels, colors, and shape language take cues from game assets, strategy-game portal benchmarks, and the available world screenshots.',
        },
        points: [
          {
            id: 'Brand title tampil sebagai pusat identitas',
            en: 'The brand title stays central to the identity',
          },
          {
            id: 'Panel rounded tebal menjaga rasa UI game',
            en: 'Thick rounded panels keep the game UI feel',
          },
          {
            id: 'Hover state dibuat ringan dan responsif',
            en: 'Hover states stay light and responsive',
          },
        ],
        action: { href: '/topup', label: { id: 'Masuk top up', en: 'Enter top up' } },
      },
      {
        eyebrow: { id: 'Account clarity', en: 'Account clarity' },
        accent: 'store',
        icon: 'fa-solid fa-user-shield',
        title: {
          id: 'Login, lookup, wallet, dan UID verified ditempatkan sebagai fondasi checkout.',
          en: 'Login, lookup, wallet, and verified UID are treated as the checkout foundation.',
        },
        body: {
          id: 'Pemain tidak perlu menebak target pembelian karena order selalu menempel ke akun login dan UID yang diverifikasi.',
          en: 'Players do not have to guess the purchase target because each order sticks to the signed-in account and the verified UID.',
        },
        points: [
          {
            id: 'Lookup akun tersedia dari halaman login',
            en: 'Account lookup is available from the login page',
          },
          {
            id: 'Dashboard menampilkan coin, gems, dan riwayat',
            en: 'The dashboard shows coins, gems, and history',
          },
          {
            id: 'Create-order selalu kembali dengan tracking URL',
            en: 'Create order always returns a tracking URL',
          },
        ],
        action: { href: '/login', label: { id: 'Login / lookup', en: 'Login / lookup' } },
      },
      {
        eyebrow: { id: 'Order confidence', en: 'Order confidence' },
        accent: 'orders',
        icon: 'fa-solid fa-receipt',
        title: {
          id: 'State order dibuat eksplisit agar pemain tahu kapan harus menunggu atau eskalasi.',
          en: 'Order states are made explicit so players know when to wait and when to escalate.',
        },
        body: {
          id: 'Halaman /orders dan /orders/:id menjaga payment state, grant state, dan reopen payment link dalam satu jalur yang konsisten.',
          en: 'The /orders and /orders/:id pages keep the payment state, grant state, and reopened payment link in one consistent lane.',
        },
        points: [
          {
            id: 'Pending, paid, success, failed terlihat jelas',
            en: 'Pending, paid, success, and failed stay clear',
          },
          {
            id: 'Payment link bisa dibuka ulang dari detail order',
            en: 'The payment link can be reopened from the order detail',
          },
          {
            id: 'Help page menutup flow dengan bukti dan FAQ',
            en: 'The help page closes the flow with evidence rules and FAQs',
          },
        ],
        action: { href: '/orders', label: { id: 'Lihat semua order', en: 'View all orders' } },
      },
    ],
  },
  features: {
    kicker: { id: 'Features highlight', en: 'Features highlight' },
    title: {
      id: 'Surface yang dibangun untuk conversion tanpa mengorbankan trust.',
      en: 'A surface built for conversion without sacrificing trust.',
    },
    body: {
      id: 'Setiap blok memakai asset lokal game: screenshot world, reference shop, icon utilitas, dan karakter runner untuk menjaga bahasa visual tetap konsisten dari fold pertama sampai footer.',
      en: 'Each block uses local game assets: world screenshots, shop references, utility icons, and the runner character to keep the visual language consistent from the first fold to the footer.',
    },
    cards: [
      {
        accent: 'world',
        image: 'assets/background/bg-parallex-1.png',
        alt: { id: 'World preview', en: 'World preview' },
        icon: 'assets/icons/icon_trophy_128x128.png',
        eyebrow: { id: 'Hero identity', en: 'Hero identity' },
        title: {
          id: 'Visual first impression langsung membawa rasa world dan progression Anomaly Rush.',
          en: 'The first visual impression instantly brings the Anomaly Rush world and progression feel.',
        },
        body: {
          id: 'Landing memakai screenshot dunia game sebagai proof bahwa ini adalah surface resmi yang menyatu dengan produk utama.',
          en: 'The landing page uses real game world screenshots as proof that this is an official surface connected to the core product.',
        },
        bullets: [
          {
            id: 'Logo dan title game dipasang besar di hero',
            en: 'The logo and game title stay large in the hero',
          },
          {
            id: 'Background gelap dipadukan dengan glow cyan dan emas',
            en: 'The dark background is paired with cyan and gold glow',
          },
          {
            id: 'Motion ringan menjaga rasa premium tanpa mengganggu baca',
            en: 'Light motion keeps a premium feel without hurting readability',
          },
        ],
      },
      {
        accent: 'store',
        image: 'assets/ui-reference/bg/bg-shop-2.png',
        alt: { id: 'Shop reference visual', en: 'Shop reference visual' },
        icon: 'assets/icons/icon_magnet_v1_96x96.png',
        eyebrow: { id: 'Checkout clarity', en: 'Checkout clarity' },
        title: {
          id: 'Value ladder produk dibuat jelas agar pemain cepat memahami jalur pembelian.',
          en: 'The product value ladder is clear so players quickly understand the purchase path.',
        },
        body: {
          id: 'Paket gems ditonjolkan sebagai jalur utama, sementara bundle tetap hadir sebagai penguat progres dan kosmetik yang mudah dibaca.',
          en: 'Gems packs are emphasized as the main lane while bundles still appear as readable progression and cosmetic boosters.',
        },
        bullets: [
          {
            id: 'Harga dan reward tampil di kartu branded',
            en: 'Pricing and rewards appear in branded cards',
          },
          {
            id: 'Badges menjaga hierarki value pack',
            en: 'Badges preserve the value-pack hierarchy',
          },
          {
            id: 'CTA beli langsung mengarah ke topup live',
            en: 'The buy CTA goes directly to the live topup page',
          },
        ],
      },
      {
        accent: 'orders',
        image: 'assets/ui-reference/bg/bg-shop.png',
        alt: { id: 'Gameplay clarity visual', en: 'Gameplay clarity visual' },
        icon: 'assets/icons/icon_shield.png',
        eyebrow: { id: 'Tracking and support', en: 'Tracking and support' },
        title: {
          id: 'Order tracking, payment reopen, dan help lane disiapkan untuk kondisi nyata setelah checkout.',
          en: 'Order tracking, payment reopening, and the help lane are prepared for real post-checkout cases.',
        },
        body: {
          id: 'Flow tidak berhenti di pembayaran. Portal menjaga akses ke detail order, grant state, dan bukti yang dibutuhkan bila ada mismatch.',
          en: 'The flow does not stop at payment. The portal keeps access to order details, grant state, and the evidence needed if a mismatch occurs.',
        },
        bullets: [
          {
            id: 'Refresh status order otomatis untuk state aktif',
            en: 'Order status refreshes automatically for active states',
          },
          {
            id: 'Support contact dan halaman bantuan mudah dicapai',
            en: 'Support contact and help pages are easy to reach',
          },
          { id: 'Semua grant tetap backend only', en: 'All grants remain backend only' },
        ],
      },
    ],
  },
  liveCatalog: {
    kicker: { id: 'Product highlights', en: 'Product highlights' },
    title: {
      id: 'Tujuh product_id game dipakai persis seperti source of truth.',
      en: 'All seven game product IDs are used exactly as the source of truth.',
    },
    body: {
      id: 'Landing menampilkan highlight 4 gems pack dan 3 official bundle agar pemain langsung paham komposisi katalog stage 1.',
      en: 'The landing page highlights 4 gems packs and 3 official bundles so players immediately understand the stage-1 catalog composition.',
    },
    liveLabel: { id: 'Gems packs', en: 'Gems packs' },
    sideLabel: { id: 'Official bundles', en: 'Official bundles' },
    cards: [
      {
        name: 'gems_small',
        display: 'Gems Small Pack',
        asset: 'assets/products/diamond-1024x1024.png',
        price: 'Rp 15.000',
        body: {
          id: '100 gems untuk refill cepat dan aman.',
          en: '100 gems for a quick and safe refill.',
        },
        stats: [
          { label: { id: 'Grant', en: 'Grant' }, value: '100 gems' },
          {
            label: { id: 'Checkout', en: 'Checkout' },
            value: { id: 'UID verified', en: 'Verified UID' },
          },
          { label: { id: 'State', en: 'State' }, value: { id: 'Live', en: 'Live' } },
        ],
        note: {
          id: 'Paket entry yang cocok untuk test checkout resmi pertama.',
          en: 'The entry pack that fits a first official checkout test.',
        },
        accent: 'starter',
      },
      {
        name: 'gems_standard',
        display: 'Gems Standard Pack',
        asset: 'assets/products/diamond-1024x1024.png',
        price: 'Rp 45.000',
        body: {
          id: '330 gems untuk repeat purchase yang paling mudah dipahami.',
          en: '330 gems for the most readable repeat purchase lane.',
        },
        stats: [
          { label: { id: 'Grant', en: 'Grant' }, value: '330 gems' },
          { label: { id: 'Role', en: 'Role' }, value: { id: 'Most chosen', en: 'Most chosen' } },
          { label: { id: 'State', en: 'State' }, value: { id: 'Live', en: 'Live' } },
        ],
        note: {
          id: 'Paket favorit untuk conversion inti stage 1.',
          en: 'The favorite pack for core stage-1 conversion.',
        },
        accent: 'featured',
      },
      {
        name: 'gems_big',
        display: 'Gems Big Pack',
        asset: 'assets/products/diamond-1024x1024.png',
        price: 'Rp 99.000',
        body: {
          id: '950 gems untuk pemain aktif yang ingin stok event lebih panjang.',
          en: '950 gems for active players who want a longer event stock.',
        },
        stats: [
          { label: { id: 'Grant', en: 'Grant' }, value: '950 gems' },
          { label: { id: 'Tier', en: 'Tier' }, value: { id: 'High value', en: 'High value' } },
          { label: { id: 'State', en: 'State' }, value: { id: 'Live', en: 'Live' } },
        ],
        note: {
          id: 'Value ladder antar pack gems terlihat paling jelas di titik ini.',
          en: 'The value ladder between gems packs becomes clearest at this point.',
        },
        accent: 'featured',
      },
      {
        name: 'gems_mega',
        display: 'Gems Mega Pack',
        asset: 'assets/products/diamond-1024x1024.png',
        price: 'Rp 199.000',
        body: {
          id: '2500 gems untuk spender besar yang ingin value tertinggi.',
          en: '2500 gems for heavy spenders seeking the highest value.',
        },
        stats: [
          { label: { id: 'Grant', en: 'Grant' }, value: '2500 gems' },
          { label: { id: 'Tier', en: 'Tier' }, value: { id: 'Mega', en: 'Mega' } },
          { label: { id: 'State', en: 'State' }, value: { id: 'Live', en: 'Live' } },
        ],
        note: {
          id: 'Paket tertinggi untuk kebutuhan top up jangka panjang.',
          en: 'The top pack for long-term top up needs.',
        },
        accent: 'featured',
      },
    ],
    side: [
      {
        name: 'Starter Bundle',
        icon: 'assets/icons/icon_boost_96x96.png',
        detail: {
          id: '1000 coin, 100 gems, magnet, shield, dan double coins',
          en: '1000 coins, 100 gems, magnet, shield, and double coins',
        },
      },
      {
        name: 'Progress Bundle',
        icon: 'assets/icons/icon_magnet_v1_96x96.png',
        detail: {
          id: '2500 coin, 250 gems, dan utilitas run lengkap',
          en: '2500 coins, 250 gems, and a full run utility set',
        },
      },
      {
        name: 'Cosmetic Bundle',
        icon: 'assets/icons/icon_shield.png',
        detail: {
          id: '1500 coin, 200 gems, dan shield ekstra untuk progres ringan',
          en: '1500 coins, 200 gems, and extra shields for light progression',
        },
      },
    ],
    footer: {
      body: {
        id: 'Semua harga, grant, dan product_id dipublikasikan dari source of truth game. Checkout penuh tetap dilakukan di halaman /topup.',
        en: 'All pricing, grants, and product IDs are published from the game source of truth. Full checkout still happens on /topup.',
      },
      action: { href: '/topup', label: { id: 'Buka semua 7 produk', en: 'Open all 7 products' } },
    },
  },
  officialFlow: {
    kicker: { id: 'How it works', en: 'How it works' },
    title: {
      id: 'Flow resmi dibuat ringkas, jelas, dan siap untuk integrasi production.',
      en: 'The official flow is compact, clear, and ready for production integration.',
    },
    body: {
      id: 'Setiap langkah mengikuti blueprint backend: create-order di server, payment redirect, webhook verification, lalu grant idempotent yang aman.',
      en: 'Each step follows the backend blueprint: server-side create-order, payment redirect, webhook verification, then safe idempotent grants.',
    },
    steps: [
      {
        number: '01',
        title: { id: 'Login atau lookup akun', en: 'Login or look up the account' },
        body: {
          id: 'Masuk dari halaman login dan pastikan akun yang dipakai benar sebelum transaksi dimulai.',
          en: 'Use the login page and confirm the chosen account before the transaction starts.',
        },
      },
      {
        number: '02',
        title: { id: 'Tautkan dan verifikasi UID', en: 'Link and verify the UID' },
        body: {
          id: 'Challenge UID memastikan reward tidak salah target ketika pembayaran berhasil.',
          en: 'The UID challenge ensures rewards cannot land on the wrong target after payment succeeds.',
        },
      },
      {
        number: '03',
        title: { id: 'Buat order lalu bayar', en: 'Create the order and pay' },
        body: {
          id: 'Frontend hanya membuka jalur checkout. Harga, metode, dan product_id tetap dijaga backend.',
          en: 'The frontend only opens the checkout lane. Pricing, methods, and product IDs remain guarded by the backend.',
        },
      },
      {
        number: '04',
        title: { id: 'Pantau status order', en: 'Track the order status' },
        body: {
          id: 'Halaman detail order terus memantau state sampai final dan tetap menyediakan jalur bantuan resmi.',
          en: 'The order detail page keeps tracking the state until final and still provides an official help lane.',
        },
      },
    ],
    statuses: [
      { key: 'locked', label: { id: 'Created', en: 'Created' } },
      { key: 'uid_linked_not_verified', label: { id: 'Pending', en: 'Pending' } },
      { key: 'pending_payment', label: { id: 'Paid', en: 'Paid' } },
      { key: 'ready_to_pay', label: { id: 'Success', en: 'Success' } },
      { key: 'failed', label: { id: 'Failed', en: 'Failed' } },
      { key: 'manual_review', label: { id: 'Expired / Cancelled', en: 'Expired / Cancelled' } },
    ],
    notes: [
      {
        id: 'Grant tidak pernah dieksekusi dari frontend.',
        en: 'The grant is never executed from the frontend.',
      },
      {
        id: 'Saldo coin dan gems dibaca ulang dari backend setelah settlement selesai.',
        en: 'Coin and gems balances are reloaded from the backend after settlement finishes.',
      },
      {
        id: 'Order trail tetap dapat dibuka dari dashboard, orders, dan help.',
        en: 'The order trail remains accessible from the dashboard, orders, and help.',
      },
    ],
  },
  updateHub: {
    kicker: { id: 'FAQ dan trust', en: 'FAQ and trust' },
    title: {
      id: 'Trust cue, FAQ singkat, dan jalur bantuan resmi tetap dekat dengan fold utama.',
      en: 'Trust cues, concise FAQs, and the official help lane stay close to the main fold.',
    },
    body: {
      id: 'Section ini merangkum alasan kenapa portal resmi ini lebih aman untuk dipakai daripada jalur tidak resmi atau sulit dilacak.',
      en: 'This section summarizes why the official portal is safer to use than unofficial or hard-to-trace alternatives.',
    },
    releaseCard: {
      badge: { id: 'Production-ready direction', en: 'Production-ready direction' },
      title: {
        id: 'Landing, topup, login, dashboard, orders, dan help sekarang bergerak sebagai satu portal yang konsisten.',
        en: 'Landing, topup, login, dashboard, orders, and help now move as one consistent portal.',
      },
      body: {
        id: 'Asset hero, panel reference, icon utilitas, avatar profile, dan screenshot gameplay dipakai untuk menjaga identitas Anomaly Rush di semua titik masuk utama.',
        en: 'Hero assets, panel references, utility icons, profile avatars, and gameplay screenshots are used to preserve Anomaly Rush identity across all main entry points.',
      },
      metrics: [
        {
          label: { id: 'Halaman aktif', en: 'Active pages' },
          value: {
            id: 'Landing, topup, login, dashboard, orders, help',
            en: 'Landing, topup, login, dashboard, orders, help',
          },
        },
        {
          label: { id: 'Checkout', en: 'Checkout' },
          value: { id: 'Create order + payment redirect', en: 'Create order + payment redirect' },
        },
        {
          label: { id: 'Tracking', en: 'Tracking' },
          value: { id: 'List, detail, refresh, bantuan', en: 'List, detail, refresh, help' },
        },
      ],
    },
    updates: [
      {
        tag: { id: 'FAQ', en: 'FAQ' },
        title: { id: 'Apakah top up bisa tanpa login?', en: 'Can I top up without logging in?' },
        body: {
          id: 'Tidak. Login wajib agar order, receipt, wallet, dan trail grant menempel ke akun yang sama.',
          en: 'No. Login is required so the order, receipt, wallet, and grant trail stay attached to the same account.',
        },
      },
      {
        tag: { id: 'FAQ', en: 'FAQ' },
        title: { id: 'Kenapa verifikasi UID wajib?', en: 'Why is UID verification required?' },
        body: {
          id: 'Karena checkout resmi harus memastikan target akun benar sebelum payment dan webhook settlement berjalan.',
          en: 'Because official checkout must confirm the correct account target before payment and webhook settlement run.',
        },
      },
      {
        tag: { id: 'FAQ', en: 'FAQ' },
        title: {
          id: 'Kalau status order tidak cocok harus ke mana?',
          en: 'Where do I go if the order state does not match?',
        },
        body: {
          id: 'Buka detail order lalu lanjut ke help center supaya bukti yang dibutuhkan bisa disiapkan dengan benar.',
          en: 'Open the order detail then continue to the help center so the required evidence can be prepared properly.',
        },
      },
    ],
    trustCards: [
      {
        title: { id: 'Webhook verified', en: 'Webhook verified' },
        body: {
          id: 'Signature payment diverifikasi di backend sebelum settlement berjalan.',
          en: 'Payment signatures are verified in the backend before settlement begins.',
        },
      },
      {
        title: { id: 'Idempotent grant', en: 'Idempotent grant' },
        body: {
          id: 'Duplicate callback tidak boleh menghasilkan double-credit ke wallet atau akun game.',
          en: 'Duplicate callbacks must never produce double credit in the wallet or game account.',
        },
      },
      {
        title: { id: 'Support ready', en: 'Support ready' },
        body: {
          id: 'Halaman help menjelaskan bukti, alur, dan jalur eskalasi yang relevan untuk order.',
          en: 'The help page explains the evidence, flow, and escalation path relevant to orders.',
        },
      },
    ],
  },
  testimonials: {
    kicker: { id: 'Testimonial', en: 'Testimonial' },
    title: {
      id: 'Rasa resmi dibangun dari clarity, bukan sekadar slogan.',
      en: 'The official feel is built from clarity, not just slogans.',
    },
    body: {
      id: 'Section ini menunjukkan pengalaman yang diharapkan pemain dari jalur resmi: target akun jelas, status order terbaca, dan bantuan mudah dicapai.',
      en: 'This section shows the experience players should expect from the official lane: a clear target account, readable order states, and easy access to help.',
    },
    items: [
      {
        quote: {
          id: '“Saya tahu order masuk ke UID yang benar karena akun, challenge, dan detail target selalu terlihat sebelum bayar.”',
          en: '"I know the order goes to the right UID because the account, challenge, and target detail stay visible before I pay."',
        },
        name: 'Astra Runner',
        role: { id: 'Fokus pada keamanan akun', en: 'Focused on account safety' },
        avatar: 'assets/profile/profile_explorer.png',
        border: 'assets/profile/borders/border_gold_premium.png',
        proof: { id: 'UID verified checkout', en: 'Verified UID checkout' },
      },
      {
        quote: {
          id: '“Halaman order membuat saya tenang karena payment link bisa dibuka ulang dan statusnya mudah dibaca di mobile.”',
          en: '"The orders page keeps me calm because the payment link can be reopened and the status is easy to read on mobile."',
        },
        name: 'Nova Scout',
        role: { id: 'Butuh tracking yang cepat', en: 'Needs fast tracking' },
        avatar: 'assets/profile/profile_astro_blue.png',
        border: 'assets/profile/borders/border_cyber.png',
        proof: { id: 'Order tracking', en: 'Order tracking' },
      },
      {
        quote: {
          id: '“Kalau ada mismatch, saya langsung tahu jalur bantuan dan bukti apa yang harus disiapkan.”',
          en: '"If there is a mismatch, I immediately know the help lane and which evidence to prepare."',
        },
        name: 'Echo Pilot',
        role: { id: 'Mengutamakan help lane resmi', en: 'Values the official help lane' },
        avatar: 'assets/profile/profile_premium.png',
        border: 'assets/profile/borders/border_shadow_v2.png',
        proof: { id: 'Support readiness', en: 'Support readiness' },
      },
    ],
  },
  cta: {
    kicker: { id: 'Ready to top up', en: 'Ready to top up' },
    title: {
      id: 'Masuk, pilih produk, lalu pantau order sampai reward benar-benar selesai.',
      en: 'Sign in, choose a product, then track the order until the reward is truly completed.',
    },
    body: {
      id: 'Landing ini menutup jalur resmi dengan CTA yang fokus: masuk ke katalog live atau langsung cek order dari akun Anda.',
      en: 'This landing page closes the official lane with focused CTAs: enter the live catalog or go directly to your orders.',
    },
    primary: {
      href: '/topup',
      icon: 'fa-solid fa-bolt',
      label: { id: 'Buka katalog', en: 'Open catalog' },
    },
    secondary: {
      href: '/orders',
      icon: 'fa-solid fa-receipt',
      label: { id: 'Lacak order', en: 'Track orders' },
    },
  },
  footer: {
    tagline: { id: 'Official game portal', en: 'Official game portal' },
    summary: {
      id: 'Portal resmi Anomaly Rush untuk login akun, top up terverifikasi, pelacakan order, dan bantuan transaksi yang lebih mudah dibaca di mobile.',
      en: 'The official Anomaly Rush portal for account login, verified top ups, order tracking, and transaction help that stays easy to read on mobile.',
    },
    capabilityLabel: { id: 'Kemampuan portal', en: 'Portal capabilities' },
    capabilities: [
      { id: 'Official top up lane', en: 'Official top up lane' },
      { id: 'UID verified targeting', en: 'Verified UID targeting' },
      { id: 'Order status clarity', en: 'Order status clarity' },
      { id: 'Help and escalation ready', en: 'Help and escalation ready' },
    ],
    quickLabel: { id: 'Akses cepat', en: 'Quick access' },
    quickLinks: [
      { href: '/', label: { id: 'Home', en: 'Home' } },
      { href: '/topup', label: { id: 'Top up', en: 'Top up' } },
      { href: '/login', label: { id: 'Login', en: 'Login' } },
      { href: '/orders', label: { id: 'Orders', en: 'Orders' } },
    ],
    policyLabel: { id: 'Informasi', en: 'Information' },
    policyLinks: [
      { href: '/help', label: { id: 'Bantuan', en: 'Help' } },
      { href: '/support', label: { id: 'Support', en: 'Support' } },
      { href: '/terms', label: { id: 'Ketentuan', en: 'Terms' } },
      { href: '/privacy', label: { id: 'Privasi', en: 'Privacy' } },
    ],
    contactLabel: { id: 'Kontak', en: 'Contact' },
    contacts: [
      {
        icon: 'fa-solid fa-headset',
        label: { id: 'Help Center', en: 'Help Center' },
        href: '/help',
        value: { id: 'Panduan, FAQ, dan eskalasi order', en: 'Guides, FAQs, and order escalation' },
      },
      {
        icon: 'fa-solid fa-life-ring',
        label: { id: 'Support Lane', en: 'Support lane' },
        href: '/support',
        value: { id: 'Kasus payment dan mismatch order', en: 'Payment cases and order mismatches' },
      },
      {
        icon: 'fa-solid fa-envelope',
        label: { id: 'Legal & Policy', en: 'Legal & policy' },
        href: '/terms',
        value: { id: 'Ketentuan, privasi, dan refund', en: 'Terms, privacy, and refunds' },
      },
    ],
    socialLabel: { id: 'Channel komunitas', en: 'Community channels' },
    socialLinks: [
      {
        key: 'instagram',
        href: 'https://instagram.com/',
        icon: 'fa-brands fa-instagram',
        label: 'Instagram',
      },
      {
        key: 'youtube',
        href: 'https://youtube.com/',
        icon: 'fa-brands fa-youtube',
        label: 'YouTube',
      },
      {
        key: 'discord',
        href: 'https://discord.com/',
        icon: 'fa-brands fa-discord',
        label: 'Discord',
      },
    ],
    paymentLabel: { id: 'Checkout live', en: 'Live checkout' },
    paymentMethods: [
      { icon: 'fa-regular fa-credit-card', label: 'Card' },
      { icon: 'fa-brands fa-apple-pay', label: 'Apple Pay' },
      { icon: 'fa-brands fa-google-pay', label: 'Google Pay' },
      { icon: 'fa-solid fa-building-columns', label: { id: 'Bank Transfer', en: 'Bank transfer' } },
    ],
    copyright: {
      id: '© 2026 Anomaly Rush. Official portal for top up, account access, and order tracking.',
      en: '© 2026 Anomaly Rush. Official portal for top ups, account access, and order tracking.',
    },
  },
};

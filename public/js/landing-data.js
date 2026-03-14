window.landingData = {
    platforms: [
        {
            key: 'google-play',
            badge: 'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png',
            label: { id: 'Google Play', en: 'Google Play' },
            href: 'https://play.google.com/store'
        },
        {
            key: 'app-store',
            badge: 'https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83',
            label: { id: 'App Store', en: 'App Store' },
            href: 'https://apps.apple.com/'
        }
    ],
    heroSlides: [
        {
            image: 'assets/landing1.png',
            badge: { id: 'Official game portal', en: 'Official game portal' },
            title: { id: 'ANOMALY RUSH', en: 'ANOMALY RUSH' },
            body: {
                id: 'Portal resmi untuk update live, self top-up, dan akses akun dalam satu command hub yang lebih bersih.',
                en: 'The official portal for live updates, self top-up, and account access inside one cleaner command hub.'
            },
            brief: [
                {
                    label: { id: 'Status', en: 'Status' },
                    value: { id: 'Portal live', en: 'Portal live' }
                },
                {
                    label: { id: 'Event', en: 'Event' },
                    value: { id: 'Frontier active', en: 'Frontier active' }
                },
                {
                    label: { id: 'Flow', en: 'Flow' },
                    value: { id: 'Self wallet top-up', en: 'Self wallet top-up' }
                }
            ]
        },
        {
            image: 'assets/landing2.png',
            badge: { id: 'Live event window', en: 'Live event window' },
            title: { id: 'SOLAR FRONTIER', en: 'SOLAR FRONTIER' },
            body: {
                id: 'Hero dibuat visual-first dengan fade transition agar terasa seperti homepage game live-service, bukan dashboard card biasa.',
                en: 'The hero is visual-first with a fade transition so it feels like a live-service game homepage instead of a generic dashboard card.'
            },
            brief: [
                {
                    label: { id: 'Board', en: 'Board' },
                    value: { id: 'Patch + event', en: 'Patch + event' }
                },
                {
                    label: { id: 'Scene', en: 'Scene' },
                    value: { id: 'landing2.png', en: 'landing2.png' }
                },
                {
                    label: { id: 'Layout', en: 'Layout' },
                    value: { id: 'Visual-first', en: 'Visual-first' }
                }
            ]
        }
    ],
    features: [
        {
            image: 'assets/landing1.png',
            kicker: { id: 'World preview', en: 'World preview' },
            title: {
                id: 'Scene utama halaman depan menampilkan area eksplorasi dan rasa dunia game.',
                en: 'The front-page hero uses exploration art to establish the game world immediately.'
            },
            body: {
                id: 'Visual utama dibuat penuh dan dominan agar halaman langsung terasa seperti website game.',
                en: 'The key visual is shown large and dominant so the page reads like a game website from the first screen.'
            }
        },
        {
            image: 'assets/landing2.png',
            kicker: { id: 'Encounter preview', en: 'Encounter preview' },
            title: {
                id: 'Visual kedua dipakai untuk menjaga ritme hero dan blok feature di bawahnya.',
                en: 'The second visual keeps the hero rhythm moving and supports the feature block below.'
            },
            body: {
                id: 'Landing hanya memakai dua gambar inti agar lebih fokus dan tidak terasa penuh noise.',
                en: 'The landing uses only two core images so it stays focused instead of noisy.'
            }
        }
    ],
    updates: [
        {
            tag: { id: 'Version', en: 'Version' },
            title: {
                id: 'Patch v1.2 membuka frontier route baru dan pembaruan command board.',
                en: 'Patch v1.2 opens a new frontier route and updates the command board.'
            },
            date: '2026.03.14'
        },
        {
            tag: { id: 'Event', en: 'Event' },
            title: {
                id: 'Event mingguan aktif dengan bonus top-up dan hadiah login.',
                en: 'The weekly event is live with top-up bonuses and login rewards.'
            },
            date: '2026.03.12'
        },
        {
            tag: { id: 'Notice', en: 'Notice' },
            title: {
                id: 'Maintenance berikutnya dijadwalkan untuk balancing dan rotasi konten.',
                en: 'The next maintenance is scheduled for balancing and content rotation.'
            },
            date: '2026.03.10'
        },
        {
            tag: { id: 'Guide', en: 'Guide' },
            title: {
                id: 'Ringkasan portal baru: update, top-up, dan dashboard kini dipisah lebih jelas.',
                en: 'New portal summary: updates, top-up, and dashboard are now separated more clearly.'
            },
            date: '2026.03.08'
        }
    ],
    systems: [
        {
            icon: 'fa-solid fa-gem',
            title: { id: 'Top-up lebih konsisten', en: 'More consistent top-up' },
            body: {
                id: 'Order terkunci ke akun login agar flow pembelian dan dashboard tetap sejalan.',
                en: 'Orders stay locked to the signed-in account so purchase flow and dashboard stay aligned.'
            }
        },
        {
            icon: 'fa-solid fa-scroll',
            title: { id: 'Board update lebih jelas', en: 'Clearer update board' },
            body: {
                id: 'Patch note, event, dan notice dibaca cepat tanpa tenggelam di layout yang terlalu ramai.',
                en: 'Patch notes, events, and notices can be scanned quickly without a crowded layout.'
            }
        },
        {
            icon: 'fa-solid fa-layer-group',
            title: { id: 'Struktur lebih rapi', en: 'Cleaner structure' },
            body: {
                id: 'Halaman tidak lagi bergantung pada HTML panjang; isi section dirender dari data.',
                en: 'The page no longer depends on long static HTML; section content is rendered from data.'
            }
        }
    ],
    cta: {
        kicker: { id: 'Portal access', en: 'Portal access' },
        title: {
            id: 'Buka top-up atau masuk ke dashboard pemain.',
            en: 'Open top-up or enter the player dashboard.'
        },
        body: {
            id: 'Bagian yang tidak penting dipotong. Yang tersisa hanya visual hero, board update, dan jalur masuk utama.',
            en: 'Non-essential parts are removed. What stays is the visual hero, update board, and the main entry path.'
        },
        primary: {
            href: 'topup.html',
            icon: 'fa-solid fa-bolt',
            label: { id: 'Top Up Sekarang', en: 'Top Up Now' }
        },
        secondary: {
            href: 'login.html',
            icon: 'fa-solid fa-right-to-bracket',
            label: { id: 'Masuk Dashboard', en: 'Enter Dashboard' }
        }
    },
    footer: {
        tagline: {
            id: 'Portal resmi untuk update, top-up, dan akses akun Anomaly Rush.',
            en: 'The official portal for Anomaly Rush updates, top-up, and account access.'
        },
        quickLinks: [
            { href: '#heroSection', label: { id: 'Beranda', en: 'Home' } },
            { href: '#featureSection', label: { id: 'Fitur', en: 'Features' } },
            { href: '#updateSection', label: { id: 'Update', en: 'Updates' } },
            { href: 'topup.html', label: { id: 'Top Up', en: 'Top Up' } }
        ]
    }
};

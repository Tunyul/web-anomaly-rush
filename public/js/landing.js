const landingState = {
    heroIndex: 0,
    heroTimer: null,
    observer: null
};

const getLanguage = () => {
    const language = (window.i18next && i18next.language) || document.documentElement.lang || 'id';
    return language.split('-')[0] === 'en' ? 'en' : 'id';
};

const localize = (value) => {
    if (value == null) {
        return '';
    }

    if (typeof value === 'string') {
        return value;
    }

    const language = getLanguage();
    return value[language] || value.id || value.en || '';
};

const renderPlatformButtons = () =>
    window.landingData.platforms.map((platform) => `
        <a href="${platform.href}" class="platform-chip platform-chip--${platform.key}" target="_blank" rel="noopener noreferrer" aria-label="${localize(platform.label)}">
            <img src="${platform.badge}" alt="${localize(platform.label)}" class="platform-badge platform-badge--${platform.key}">
        </a>
    `).join('');

const renderHeroBriefItems = (brief) =>
    brief.map((item) => `
        <div class="hero-brief-item">
            <span>${localize(item.label)}</span>
            <strong>${localize(item.value)}</strong>
        </div>
    `).join('');

const updateHeroSection = () => {
    const section = document.getElementById('heroSection');
    const slides = window.landingData.heroSlides;
    const slide = slides[landingState.heroIndex];

    if (!section || !slide) {
        return;
    }

    section.querySelector('.hero-kicker').textContent = localize(slide.badge);
    section.querySelector('.hero-title').textContent = localize(slide.title);
    section.querySelector('.hero-body').textContent = localize(slide.body);
    section.querySelector('.hero-panel-label').textContent = getLanguage() === 'en' ? 'Live brief' : 'Live brief';
    section.querySelector('.hero-brief-list').innerHTML = renderHeroBriefItems(slide.brief);
    section.querySelector('[data-hero-cta="topup"]').textContent = getLanguage() === 'en' ? 'Top Up Now' : 'Top Up Sekarang';
    section.querySelector('[data-hero-cta="updates"]').textContent = getLanguage() === 'en' ? 'View Updates' : 'Lihat Update';

    section.querySelectorAll('.hero-media').forEach((media, index) => {
        media.classList.toggle('is-active', index === landingState.heroIndex);
    });

    section.querySelectorAll('[data-hero-index]').forEach((button, index) => {
        button.classList.toggle('is-active', index === landingState.heroIndex);
        button.setAttribute('aria-label', localize(slides[index].badge));
    });
};

const setHeroIndex = (nextIndex, restartAutoplay = false) => {
    const slides = window.landingData.heroSlides;
    landingState.heroIndex = (nextIndex + slides.length) % slides.length;
    updateHeroSection();

    if (restartAutoplay) {
        startHeroAutoplay();
    }
};

const renderHeroSection = () => {
    const section = document.getElementById('heroSection');
    const slides = window.landingData.heroSlides;
    const slide = slides[landingState.heroIndex];

    section.innerHTML = `
        <div class="hero-stage">
            <div class="hero-media-stack" aria-hidden="true">
                ${slides.map((item, index) => `
                    <div class="hero-media${index === landingState.heroIndex ? ' is-active' : ''}" style="background-image: url('${item.image}')"></div>
                `).join('')}
            </div>
            <div class="hero-overlay"></div>
            <div class="container hero-layout">
                <div class="hero-copy reveal">
                    <span class="section-kicker hero-kicker">${localize(slide.badge)}</span>
                    <h1 class="hero-title">${localize(slide.title)}</h1>
                    <p class="hero-body">${localize(slide.body)}</p>
                    <div class="hero-actions">
                        <a href="topup.html" class="btn btn-primary" data-hero-cta="topup">${getLanguage() === 'en' ? 'Top Up Now' : 'Top Up Sekarang'}</a>
                        <a href="#updateSection" class="btn btn-accent" data-hero-cta="updates">${getLanguage() === 'en' ? 'View Updates' : 'Lihat Update'}</a>
                    </div>
                </div>
                <aside class="hero-panel reveal">
                    <span class="hero-panel-label">${getLanguage() === 'en' ? 'Live brief' : 'Live brief'}</span>
                    <div class="hero-brief-list">
                        ${renderHeroBriefItems(slide.brief)}
                    </div>
                </aside>
            </div>
            <div class="container hero-footer reveal">
                <div class="platform-row">
                    ${renderPlatformButtons()}
                </div>
            </div>
            <div class="hero-controls">
                <button type="button" class="hero-arrow" data-hero-direction="-1" aria-label="Previous slide">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <div class="hero-dots">
                    ${slides.map((item, index) => `
                        <button type="button" class="hero-dot${index === landingState.heroIndex ? ' is-active' : ''}" data-hero-index="${index}" aria-label="${localize(item.badge)}"></button>
                    `).join('')}
                </div>
                <button type="button" class="hero-arrow" data-hero-direction="1" aria-label="Next slide">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;

    section.querySelectorAll('[data-hero-index]').forEach((button) => {
        button.addEventListener('click', () => {
            setHeroIndex(Number(button.dataset.heroIndex), true);
        });
    });

    section.querySelectorAll('[data-hero-direction]').forEach((button) => {
        button.addEventListener('click', () => {
            setHeroIndex(landingState.heroIndex + Number(button.dataset.heroDirection), true);
        });
    });

    section.onmouseenter = stopHeroAutoplay;
    section.onmouseleave = startHeroAutoplay;
};

const renderHubSection = () => {
    const section = document.getElementById('hubSection');

    section.innerHTML = `
        <div class="container hub-shell">
            <div class="hub-grid">
                <section id="featureSection" class="hub-panel media-panel reveal">
                    <div class="panel-header">
                        <span class="section-kicker">${getLanguage() === 'en' ? 'Feature showcase' : 'Feature showcase'}</span>
                        <h2>${getLanguage() === 'en' ? 'Visual-first portal sections' : 'Section portal yang visual-first'}</h2>
                    </div>
                    <div class="feature-showcase-list">
                        ${window.landingData.features.map((item) => `
                            <article class="feature-showcase-item">
                                <div class="feature-showcase-media" style="background-image: url('${item.image}')"></div>
                                <div class="feature-showcase-copy">
                                    <span>${localize(item.kicker)}</span>
                                    <h3>${localize(item.title)}</h3>
                                    <p>${localize(item.body)}</p>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </section>

                <section id="updateSection" class="hub-panel update-panel reveal">
                    <div class="panel-header">
                        <span class="section-kicker">${getLanguage() === 'en' ? 'Latest updates' : 'Update terbaru'}</span>
                        <h2>${getLanguage() === 'en' ? 'Command board' : 'Command board'}</h2>
                    </div>
                    <div class="update-list">
                        ${window.landingData.updates.map((item, index) => `
                            <article class="update-item${index === 0 ? ' is-featured' : ''}">
                                <div class="update-meta">
                                    <span class="update-tag">${localize(item.tag)}</span>
                                    <time>${item.date}</time>
                                </div>
                                <h3>${localize(item.title)}</h3>
                            </article>
                        `).join('')}
                    </div>
                </section>
            </div>

            <section class="system-strip reveal">
                ${window.landingData.systems.map((item) => `
                    <article class="system-card">
                        <div class="system-icon">
                            <i class="${item.icon}"></i>
                        </div>
                        <h3>${localize(item.title)}</h3>
                        <p>${localize(item.body)}</p>
                    </article>
                `).join('')}
            </section>
        </div>
    `;
};

const renderCtaSection = () => {
    const section = document.getElementById('ctaSection');
    const cta = window.landingData.cta;

    section.innerHTML = `
        <div class="container">
            <section class="cta-banner reveal">
                <div class="cta-copy">
                    <span class="section-kicker">${localize(cta.kicker)}</span>
                    <h2>${localize(cta.title)}</h2>
                    <p>${localize(cta.body)}</p>
                </div>
                <div class="cta-actions">
                    <a href="${cta.primary.href}" class="btn btn-primary">
                        <i class="${cta.primary.icon}"></i>
                        <span>${localize(cta.primary.label)}</span>
                    </a>
                    <a href="${cta.secondary.href}" class="btn btn-accent">
                        <i class="${cta.secondary.icon}"></i>
                        <span>${localize(cta.secondary.label)}</span>
                    </a>
                </div>
            </section>
        </div>
    `;
};

const renderFooter = () => {
    const footer = document.getElementById('landingFooter');

    footer.innerHTML = `
        <div class="container footer-shell">
            <div class="footer-brand">
                <img src="assets/logo.svg" alt="Anomaly Rush">
                <div>
                    <strong>ANOMALY RUSH</strong>
                    <p>${localize(window.landingData.footer.tagline)}</p>
                </div>
            </div>
            <div class="footer-links">
                ${window.landingData.footer.quickLinks.map((link) => `
                    <a href="${link.href}">${localize(link.label)}</a>
                `).join('')}
            </div>
        </div>
    `;
};

const observeRevealItems = () => {
    if (landingState.observer) {
        landingState.observer.disconnect();
    }

    landingState.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                landingState.observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach((item) => {
        landingState.observer.observe(item);
    });
};

const stopHeroAutoplay = () => {
    if (landingState.heroTimer) {
        clearInterval(landingState.heroTimer);
        landingState.heroTimer = null;
    }
};

const startHeroAutoplay = () => {
    stopHeroAutoplay();
    landingState.heroTimer = setInterval(() => {
        setHeroIndex(landingState.heroIndex + 1);
    }, 6200);
};

const setActiveNavLink = (activeHash) => {
    document.querySelectorAll('.nav-links > a[href^="#"]').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === activeHash);
    });
};

const scrollToSection = (hash, pushHistory = true) => {
    const target = document.querySelector(hash);
    const navbar = document.querySelector('.landing-nav');

    if (!target || !navbar) {
        return;
    }

    const navOffset = navbar.offsetHeight + 12;
    const targetTop = hash === '#heroSection'
        ? 0
        : Math.max(window.scrollY + target.getBoundingClientRect().top - navOffset, 0);

    window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
    });

    if (pushHistory) {
        window.history.pushState({}, '', hash);
    }

    setActiveNavLink(hash);
};

const syncAuthLink = () => {
    const authLink = document.querySelector('.nav-auth-link');
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (!authLink) {
        return;
    }

    if (user) {
        authLink.href = 'dashboard.html';
        authLink.setAttribute('data-i18n', 'nav.dashboard');
    } else {
        authLink.href = 'login.html';
        authLink.setAttribute('data-i18n', 'nav.login');
    }

    if (window.updateTranslations) {
        window.updateTranslations();
    }
};

const bindNavigation = () => {
    const navbar = document.querySelector('.landing-nav');
    const mobileButton = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navAnchors = [...document.querySelectorAll('.nav-links > a[href^="#"]')];
    const closeMobileMenu = () => {
        if (!navLinks || !mobileButton || !navbar) {
            return;
        }

        navLinks.classList.remove('active');
        navbar.classList.remove('menu-open');
        mobileButton.setAttribute('aria-expanded', 'false');
        mobileButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    };

    const updateNavState = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 24);

        const currentSection = navAnchors.find((link) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) {
                return false;
            }

            const top = target.getBoundingClientRect().top;
            return top <= 180 && top > -target.clientHeight + 180;
        });

        setActiveNavLink(currentSection ? currentSection.getAttribute('href') : '#heroSection');
    };

    navAnchors.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            const targetHash = link.getAttribute('href');
            scrollToSection(targetHash);

            closeMobileMenu();
        });
    });

    window.addEventListener('scroll', updateNavState);
    updateNavState();

    if (mobileButton && navLinks) {
        mobileButton.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            navbar.classList.toggle('menu-open', isOpen);
            mobileButton.setAttribute('aria-expanded', String(isOpen));
            mobileButton.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', (event) => {
            if (!navbar.contains(event.target)) {
                closeMobileMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 980) {
                closeMobileMenu();
            }
        });
    }
};

const renderLanding = () => {
    renderHeroSection();
    renderHubSection();
    renderCtaSection();
    renderFooter();
    syncAuthLink();
    observeRevealItems();
    startHeroAutoplay();
};

document.addEventListener('DOMContentLoaded', () => {
    renderLanding();
    bindNavigation();

    if (window.location.hash) {
        window.requestAnimationFrame(() => {
            scrollToSection(window.location.hash, false);
        });
    }
});

document.addEventListener('app:language-changed', () => {
    renderLanding();
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        stopHeroAutoplay();
        return;
    }

    startHeroAutoplay();
});

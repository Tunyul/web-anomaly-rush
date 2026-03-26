document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('landing-page')) {
        return;
    }

    const navbar = document.querySelector('.landing-nav');
    const mobileButton = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

    const createNavAnchor = ({ href, key, label, className = '' }) => {
        const link = document.createElement('a');
        link.href = href;
        link.setAttribute('data-i18n', key);
        link.textContent = label;

        if (className) {
            link.className = className;
        }

        return link;
    };

    const hydrateSharedNav = () => {
        if (!navLinks) {
            return null;
        }

        const languageSelector = navLinks.querySelector('.language-selector');
        const sharedLinks = [
            createNavAnchor({ href: '/#heroSection', key: 'nav.home', label: 'Home' }),
            createNavAnchor({ href: '/#featureSection', key: 'nav.features', label: 'Fitur' }),
            createNavAnchor({ href: '/#updateSection', key: 'nav.updates', label: 'Update' }),
            createNavAnchor({ href: '/topup', key: 'nav.topup', label: 'Top Up', className: 'highlight' }),
            createNavAnchor({ href: '/login', key: 'nav.login', label: 'Masuk', className: 'nav-auth-link' }),
        ];

        navLinks.innerHTML = '';
        sharedLinks.forEach((link) => navLinks.appendChild(link));

        if (languageSelector) {
            navLinks.appendChild(languageSelector);
        }

        return navLinks.querySelector('.nav-auth-link');
    };

    const authLink = hydrateSharedNav();

    const syncAuthLink = () => {
        const user = window.authSession.getUser();

        if (!authLink) {
            return;
        }

        if (user) {
            authLink.href = '/dashboard';
            authLink.setAttribute('data-i18n', 'nav.dashboard');
            authLink.textContent = 'Dashboard';
        } else {
            authLink.href = '/login';
            authLink.setAttribute('data-i18n', 'nav.login');
            authLink.textContent = 'Masuk';
        }

        navLinks.querySelectorAll('a').forEach((link) => link.classList.remove('active'));

        if (currentPath === '/topup') {
            navLinks.querySelector('a[href="/topup"]')?.classList.add('active');
        } else if (currentPath === '/dashboard' && user) {
            authLink.classList.add('active');
        } else if (currentPath === '/login' && !user) {
            authLink.classList.add('active');
        }

        if (window.updateTranslations) {
            window.updateTranslations();
        }
    };

    const closeMobileMenu = () => {
        if (!navbar || !mobileButton || !navLinks) {
            return;
        }

        navLinks.classList.remove('active');
        navbar.classList.remove('menu-open');
        mobileButton.setAttribute('aria-expanded', 'false');
        mobileButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    };

    const updateNavState = () => {
        if (!navbar) {
            return;
        }

        navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    window.authSession.restoreSession().finally(syncAuthLink);
    updateNavState();
    window.addEventListener('scroll', updateNavState);
    window.addEventListener('auth:changed', syncAuthLink);

    if (mobileButton && navLinks && navbar) {
        mobileButton.addEventListener('click', (event) => {
            event.stopPropagation();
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

});

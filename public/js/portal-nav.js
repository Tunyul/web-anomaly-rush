document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('landing-page')) {
        return;
    }

    const navbar = document.querySelector('.landing-nav');
    const mobileButton = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const authLink = document.querySelector('.nav-auth-link');

    const syncAuthLink = () => {
        const user = JSON.parse(localStorage.getItem('user') || 'null');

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

    syncAuthLink();
    updateNavState();
    window.addEventListener('scroll', updateNavState);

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

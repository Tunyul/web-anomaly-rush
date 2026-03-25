const API_URL = '/api/v1';

function t(key, fallback) {
    if (typeof i18next !== 'undefined') {
        const translated = i18next.t(key);
        if (translated && translated !== key) {
            return translated;
        }
    }

    return fallback;
}

function getSafeRedirect(defaultPath = '/dashboard') {
    const urlParams = new URLSearchParams(window.location.search);
    const redirect = urlParams.get('redirect');

    if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
        return redirect;
    }

    return defaultPath;
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const identifier = document.getElementById('identifier').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier, password })
        });

        const data = await res.json();

        if (res.ok) {
            // Simpan token
            localStorage.setItem('token', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data.user));
            // Check if there is a redirect URL
            window.location.href = getSafeRedirect();
        } else {
            errorMsg.innerText = data.error || t('login.error_failed', 'Login gagal');
            errorMsg.style.display = 'block';
        }
    } catch (err) {
        console.error(err);
        errorMsg.innerText = t('login.error_server', 'Server Error');
        errorMsg.style.display = 'block';
    }
});

const toggleAuthModeLink = document.getElementById('toggleAuthModeLink');

if (toggleAuthModeLink) {
    toggleAuthModeLink.addEventListener('click', (event) => {
        event.preventDefault();
        toggleAuthMode();
    });
}

function toggleAuthMode() {
    const registerNote = document.getElementById('registerNote');
    registerNote.textContent = t('login.register_note', 'Pendaftaran frontend belum aktif. Gunakan endpoint register API.');
    registerNote.className = 'status-banner status-warning';
}

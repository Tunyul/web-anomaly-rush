const API_URL = '/api/v1';

function readJsonSafely(response) {
  return response.json().catch(() => null);
}

function setFieldErrorState(active) {
  ['identifier', 'password'].forEach((fieldId) => {
    const field = document.getElementById(fieldId);

    if (field) {
      field.setAttribute('aria-invalid', active ? 'true' : 'false');
    }
  });
}

function setError(message = '') {
  const errorMsg = document.getElementById('loginError');

  if (!message) {
    errorMsg.innerText = '';
    errorMsg.classList.add('hidden');
    setFieldErrorState(false);
    return;
  }

  errorMsg.innerText = message;
  errorMsg.classList.remove('hidden');
  setFieldErrorState(true);
}

function setLoginBusy(isBusy) {
  const loginForm = document.getElementById('loginForm');
  const submitButton = loginForm.querySelector('button[type="submit"]');
  const controls = loginForm.querySelectorAll('input, button');

  if (!submitButton.dataset.defaultLabel) {
    submitButton.dataset.defaultLabel = submitButton.innerText.trim();
  }

  submitButton.innerText = isBusy
    ? t('login.btn_loading', 'Memproses...')
    : submitButton.dataset.defaultLabel;

  controls.forEach((control) => {
    control.disabled = isBusy;
  });

  loginForm.setAttribute('aria-busy', isBusy ? 'true' : 'false');
}

function resolveLoginErrorMessage(response, payload) {
  const code = String(payload?.code || '');

  if (code === 'AUTH_RATE_LIMITED' || response.status === 429) {
    return t('login.error_rate_limited', 'Terlalu banyak percobaan masuk. Coba lagi sebentar.');
  }

  if (code === 'AUTH_INVALID_LOGIN' || response.status === 401) {
    return t(
      'login.error_invalid_login',
      'Data login tidak cocok. Periksa lagi email, username, dan password.',
    );
  }

  if (response.status >= 500) {
    return t('login.error_server', 'Server Error');
  }

  return t('login.error_failed', 'Login gagal');
}

function getSafeRedirect(defaultPath = '/dashboard') {
  const urlParams = new URLSearchParams(window.location.search);
  const redirect = urlParams.get('redirect');

  if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect;
  }

  return defaultPath;
}

function updatePasswordToggleState(passwordInput, passwordToggle, visible) {
  passwordInput.type = visible ? 'text' : 'password';
  passwordToggle.innerHTML = visible
    ? '<i class="fa-regular fa-eye-slash"></i>'
    : '<i class="fa-regular fa-eye"></i>';

  const label = visible
    ? t('login.hide_password', 'Sembunyikan password')
    : t('login.show_password', 'Lihat password');

  passwordToggle.setAttribute('aria-label', label);
  passwordToggle.setAttribute('title', label);
}

async function handleLoginSubmit(event) {
  event.preventDefault();

  const identifier = document.getElementById('loginIdentifier').value.trim();
  const password = document.getElementById('loginPassword').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  setError('');
  setLoginBusy(true);

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ identifier, password, rememberMe }),
    });

    const data = await readJsonSafely(response);

    if (!response.ok) {
      setError(resolveLoginErrorMessage(response, data));
      return;
    }

    window.authSession.persist(
      {
        accessToken: data.accessToken,
        user: data.user,
      },
      rememberMe,
    );

    window.location.href = getSafeRedirect();
  } catch (error) {
    console.error(error);
    setError(t('login.error_server', 'Server Error'));
  } finally {
    setLoginBusy(false);
  }
}

async function bootstrapLoginPage() {
  const session = await window.authSession.restoreSession();

  if (session?.user) {
    window.location.href = getSafeRedirect();
    return;
  }

  const loginForm = document.getElementById('loginForm');
  const passwordInput = document.getElementById('loginPassword');
  const rememberMe = document.getElementById('rememberMe');
  const passwordToggle = document.getElementById('passwordToggle');

  if (!loginForm || !passwordInput) {
    console.warn('[Auth] Login form elements not found');
    return;
  }

  loginForm.addEventListener('submit', handleLoginSubmit);
  rememberMe.checked = window.authSession.isRemembered();

  ['input', 'change'].forEach((eventName) => {
    passwordInput.addEventListener(eventName, () => setError(''));
    document.getElementById('loginIdentifier').addEventListener(eventName, () => setError(''));
  });

  // Password visibility toggle
  if (passwordToggle && passwordInput) {
    let passwordVisible = false;

    passwordToggle.addEventListener('click', () => {
      passwordVisible = !passwordVisible;
      updatePasswordToggleState(passwordInput, passwordToggle, passwordVisible);
    });
  }
}

async function handleLookupSubmit(event) {
  event.preventDefault();

  const lookupIdentifier = document.getElementById('lookupIdentifier');
  const lookupResult = document.getElementById('lookupResult');
  const identifier = lookupIdentifier?.value?.trim();

  if (!lookupResult || !identifier) {
    if (lookupResult) {
      lookupResult.className = 'status-banner status-warning';
      lookupResult.textContent = 'Masukkan player ID atau username lebih dulu.';
    }
    return;
  }

  lookupResult.className = 'status-banner status-warning';
  lookupResult.textContent = 'Memeriksa akun...';

  try {
    const response = await fetch(`${API_URL}/users/check/${encodeURIComponent(identifier)}`);
    const payload = await readJsonSafely(response);

    if (!response.ok) {
      lookupResult.className = 'status-banner status-error';
      lookupResult.textContent = payload?.error || 'Akun tidak ditemukan.';
      return;
    }

    lookupResult.className = 'status-banner status-success';
    lookupResult.textContent = `Akun ditemukan: ${payload.username} · ID ${payload.id}`;
  } catch (error) {
    console.error(error);
    lookupResult.className = 'status-banner status-error';
    lookupResult.textContent = 'Lookup akun gagal diproses.';
  }
}

bootstrapLoginPage();

const toggleAuthModeLink = document.getElementById('toggleAuthModeLink');

if (toggleAuthModeLink) {
  toggleAuthModeLink.addEventListener('click', (event) => {
    event.preventDefault();
    toggleAuthMode();
  });
}

function toggleAuthMode() {
  const registerNote = document.getElementById('registerNote');
  registerNote.textContent = t(
    'login.register_note',
    'Pendaftaran frontend belum aktif. Gunakan endpoint register API.',
  );
  registerNote.className = 'status-banner status-warning';
}

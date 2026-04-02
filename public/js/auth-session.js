const AUTH_SESSION_KEY = 'auth_session_v1';
const LEGACY_ACCESS_TOKEN_KEY = 'token';
const LEGACY_REFRESH_TOKEN_KEY = 'refreshToken';
const LEGACY_USER_KEY = 'user';

const authStorageBackends = [
  { storage: window.localStorage, remember: true },
  { storage: window.sessionStorage, remember: false },
];
let refreshInFlight = null;

function parseStoredJson(value) {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function readPersistedSession() {
  for (const backend of authStorageBackends) {
    const persisted = parseStoredJson(backend.storage.getItem(AUTH_SESSION_KEY));

    if (persisted?.accessToken || persisted?.user) {
      return {
        accessToken: persisted.accessToken || '',
        user: persisted.user || null,
        remember: backend.remember,
      };
    }
  }

  return null;
}

function clearLegacyKeys() {
  authStorageBackends.forEach(({ storage }) => {
    storage.removeItem(LEGACY_ACCESS_TOKEN_KEY);
    storage.removeItem(LEGACY_REFRESH_TOKEN_KEY);
    storage.removeItem(LEGACY_USER_KEY);
  });
}

function notifyAuthChange() {
  window.dispatchEvent(
    new CustomEvent('auth:changed', {
      detail: {
        user: window.authSession.getUser(),
      },
    }),
  );
}

function clearPersistedSession(emitEvent = true) {
  authStorageBackends.forEach(({ storage }) => {
    storage.removeItem(AUTH_SESSION_KEY);
  });
  clearLegacyKeys();

  if (emitEvent) {
    notifyAuthChange();
  }
}

function persistSession(session, remember = true, emitEvent = true) {
  clearPersistedSession(false);

  const targetStorage = remember ? window.localStorage : window.sessionStorage;
  const payload = {
    accessToken: session.accessToken || '',
    user: session.user || null,
  };

  targetStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));

  if (emitEvent) {
    notifyAuthChange();
  }

  return {
    ...payload,
    remember,
  };
}

function migrateLegacySession() {
  const existingSession = readPersistedSession();

  if (existingSession) {
    clearLegacyKeys();
    return existingSession;
  }

  const legacyAccessToken = window.localStorage.getItem(LEGACY_ACCESS_TOKEN_KEY);
  const legacyUser = parseStoredJson(window.localStorage.getItem(LEGACY_USER_KEY));

  if (!legacyAccessToken && !legacyUser) {
    return null;
  }

  return persistSession(
    {
      accessToken: legacyAccessToken || '',
      user: legacyUser || null,
    },
    true,
    false,
  );
}

function readSession() {
  return readPersistedSession() || migrateLegacySession();
}

function decodeBase64Url(value) {
  const normalized = String(value || '')
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));

  return window.atob(`${normalized}${padding}`);
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) {
      return null;
    }
    const payload = decodeBase64Url(parts[1]);
    if (!payload) {
      return null;
    }
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

function isTokenExpiringSoon(token, leadTimeMs = 30000) {
  const payload = decodeJwtPayload(token);

  if (!payload?.exp) {
    return false;
  }

  return payload.exp * 1000 <= Date.now() + leadTimeMs;
}

async function shouldRetryAfterAuthFailure(response) {
  if (response.status === 401) {
    return true;
  }

  if (response.status !== 403) {
    return false;
  }

  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    return false;
  }

  try {
    const payload = await response.clone().json();
    return payload?.code === 'AUTH_TOKEN_INVALID';
  } catch {
    return false;
  }
}

async function requestRefresh() {
  return fetch('/api/v1/auth/refresh', {
    method: 'POST',
    credentials: 'same-origin',
  });
}

async function requestLogout() {
  return fetch('/api/v1/auth/logout', {
    method: 'POST',
    credentials: 'same-origin',
  });
}

window.authSession = {
  getSession() {
    return readSession();
  },

  getUser() {
    return readSession()?.user || null;
  },

  getAccessToken() {
    return readSession()?.accessToken || '';
  },

  isRemembered() {
    return Boolean(readSession()?.remember);
  },

  hasSession() {
    const session = readSession();
    return Boolean(session?.accessToken || session?.user);
  },

  persist(session, remember = true) {
    return persistSession(session, remember);
  },

  clear() {
    clearPersistedSession();
  },

  logout(redirectPath = '/login') {
    requestLogout()
      .catch(() => null)
      .finally(() => {
        clearPersistedSession();
        window.location.href = redirectPath;
      });
  },

  redirectToLogin(redirectPath = '') {
    const safePath =
      typeof redirectPath === 'string' && redirectPath.startsWith('/') ? redirectPath : '';

    window.location.href = safePath ? `/login?redirect=${encodeURIComponent(safePath)}` : '/login';
  },

  async refresh() {
    if (refreshInFlight) {
      return refreshInFlight;
    }

    const session = readSession();
    refreshInFlight = (async () => {
      const response = await requestRefresh();
      const raw = await response.text();
      const payload = raw ? JSON.parse(raw) : null;

      if (!response.ok) {
        clearPersistedSession();
        const error = new Error(payload?.error || 'Session refresh failed');
        error.status = response.status;
        throw error;
      }

      return persistSession(
        {
          accessToken: payload.accessToken,
          user: payload.user,
        },
        Boolean(payload?.session?.remembered ?? session?.remember),
      );
    })();

    try {
      return await refreshInFlight;
    } finally {
      refreshInFlight = null;
    }
  },

  async restoreSession() {
    const session = readSession();

    if (!session) {
      return null;
    }

    if (session.accessToken && session.user && !isTokenExpiringSoon(session.accessToken)) {
      return session;
    }

    try {
      return await this.refresh();
    } catch {
      return null;
    }
  },

  async requireSession(redirectPath = '/dashboard') {
    const session = await this.restoreSession();

    if (session?.accessToken && session?.user) {
      return session;
    }

    clearPersistedSession(false);
    this.redirectToLogin(redirectPath);
    return null;
  },

  async fetchWithAuth(url, options = {}, retry = true) {
    let session = await this.restoreSession();
    const headers = new Headers(options.headers || {});

    if (session?.accessToken) {
      headers.set('Authorization', `Bearer ${session.accessToken}`);
    }

    let response = await fetch(url, {
      ...options,
      headers,
      credentials: options.credentials || 'same-origin',
    });

    if (!retry || (!session?.accessToken && !session?.user)) {
      return response;
    }

    if (!(await shouldRetryAfterAuthFailure(response))) {
      return response;
    }

    try {
      session = await this.refresh();
    } catch {
      return response;
    }

    const retryHeaders = new Headers(options.headers || {});

    if (session?.accessToken) {
      retryHeaders.set('Authorization', `Bearer ${session.accessToken}`);
    }

    response = await fetch(url, {
      ...options,
      headers: retryHeaders,
      credentials: options.credentials || 'same-origin',
    });

    return response;
  },
};

const GAME_UID_API_URL = '/api/v1/users/game-uid';

function extractApiError(payload, fallback) {
    if (payload?.error) {
        return payload.error;
    }

    if (Array.isArray(payload?.errors) && payload.errors.length) {
        return payload.errors[0].msg || fallback;
    }

    return fallback;
}

async function gameUidRequest(path, options = {}) {
    const response = await fetch(`${GAME_UID_API_URL}${path}`, {
        method: options.method || 'GET',
        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...(options.token ? { 'Authorization': `Bearer ${options.token}` } : {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const raw = await response.text();
    const payload = raw ? JSON.parse(raw) : null;

    if (!response.ok) {
        const error = new Error(extractApiError(payload, 'Game UID request failed.'));
        error.status = response.status;
        error.payload = payload;
        throw error;
    }

    return payload;
}

window.gameUidApi = {
    fetchStatus(token) {
        return gameUidRequest('', { token });
    },
    link(token, gameUid) {
        return gameUidRequest('/link', {
            method: 'POST',
            token,
            body: { game_uid: gameUid },
        });
    },
    verify(token, challengeToken) {
        return gameUidRequest('/verify', {
            method: 'POST',
            token,
            body: { challenge_token: challengeToken },
        });
    },
};

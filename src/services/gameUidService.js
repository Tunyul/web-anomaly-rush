const crypto = require('node:crypto');

const STUB_SALT = 'anomaly-rush-game-uid-stub';

const normalizeGameUid = (value) =>
  String(value || '')
    .trim()
    .toUpperCase();

const buildDigest = (userId, gameUid) =>
  crypto
    .createHash('sha256')
    .update(`${STUB_SALT}:${userId}:${normalizeGameUid(gameUid)}`)
    .digest('hex');

const buildChallengeToken = (userId, gameUid) =>
  `stub_${buildDigest(userId, gameUid).slice(0, 24)}`;

const buildChallengeCode = (userId, gameUid) =>
  `AR-${buildDigest(userId, gameUid).slice(0, 6).toUpperCase()}`;

const getPlayerSummary = ({ gameUid }) => {
  const normalizedGameUid = normalizeGameUid(gameUid);
  const digest = buildDigest('summary', normalizedGameUid);
  const shard = parseInt(digest.slice(0, 2), 16);
  const level = 10 + (parseInt(digest.slice(2, 4), 16) % 60);
  const regions = ['SEA', 'GLOBAL', 'ID'];

  return {
    player_name: `Ranger-${digest.slice(4, 8).toUpperCase()}`,
    game_uid: normalizedGameUid,
    region: regions[shard % regions.length],
    level,
  };
};

const startUidVerification = ({ userId, gameUid }) => {
  const normalizedGameUid = normalizeGameUid(gameUid);

  return {
    game_uid: normalizedGameUid,
    challenge_token: buildChallengeToken(userId, normalizedGameUid),
    challenge_code: buildChallengeCode(userId, normalizedGameUid),
    instructions:
      'Stub challenge aktif. Simpan kode challenge ini lalu konfirmasi verifikasi dari portal.',
    player_summary: getPlayerSummary({ gameUid: normalizedGameUid }),
  };
};

const confirmUidVerification = ({ userId, gameUid, challengeToken }) => {
  const normalizedGameUid = normalizeGameUid(gameUid);
  const expectedToken = buildChallengeToken(userId, normalizedGameUid);

  if (!challengeToken || challengeToken !== expectedToken) {
    const error = new Error('Invalid challenge token');
    error.statusCode = 403;
    throw error;
  }

  return {
    verified_at: new Date(),
    player_summary: getPlayerSummary({ gameUid: normalizedGameUid }),
  };
};

const serializeGameUidStatus = (user, options = {}) => {
  const includeChallenge = Boolean(options.includeChallenge);
  const normalizedGameUid = normalizeGameUid(user.game_uid);
  const linked = Boolean(normalizedGameUid);
  const verified = linked && Boolean(user.game_uid_verified);

  return {
    game_uid: linked ? normalizedGameUid : null,
    linked,
    verified,
    verified_at: user.game_uid_verified_at || null,
    link_method: linked ? user.game_uid_link_method || 'challenge' : null,
    topup_locked: !verified,
    player_summary: linked ? getPlayerSummary({ gameUid: normalizedGameUid }) : null,
    challenge:
      includeChallenge && linked && !verified
        ? startUidVerification({ userId: user.id, gameUid: normalizedGameUid })
        : null,
  };
};

module.exports = {
  normalizeGameUid,
  startUidVerification,
  confirmUidVerification,
  getPlayerSummary,
  serializeGameUidStatus,
};

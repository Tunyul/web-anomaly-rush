const crypto = require('node:crypto');
const { promisify } = require('node:util');

const scryptAsync = promisify(crypto.scrypt);

const SCRYPT_PREFIX = 'scrypt';
const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_SALT_BYTES = 16;

const isScryptHash = (value) => String(value || '').startsWith(`${SCRYPT_PREFIX}$`);
const isLegacyBcryptHash = (value) => /^\$2[aby]\$\d+\$/.test(String(value || ''));

const hashPassword = async (password) => {
  const salt = crypto.randomBytes(SCRYPT_SALT_BYTES).toString('hex');
  const derivedKey = await scryptAsync(password, salt, SCRYPT_KEY_LENGTH);

  return `${SCRYPT_PREFIX}$${salt}$${Buffer.from(derivedKey).toString('hex')}`;
};

const verifyScryptPassword = async (password, passwordHash) => {
  const [, salt, storedKeyHex] = String(passwordHash || '').split('$');

  if (!salt || !storedKeyHex) {
    return false;
  }

  const storedKey = Buffer.from(storedKeyHex, 'hex');
  const derivedKey = Buffer.from(await scryptAsync(password, salt, storedKey.length));

  if (storedKey.length !== derivedKey.length) {
    return false;
  }

  return crypto.timingSafeEqual(storedKey, derivedKey);
};

const verifyPassword = async (password, passwordHash) => {
  if (isScryptHash(passwordHash)) {
    return {
      valid: await verifyScryptPassword(password, passwordHash),
      needsRehash: false,
    };
  }

  if (isLegacyBcryptHash(passwordHash)) {
    const bcrypt = require('bcrypt');
    const valid = await bcrypt.compare(password, passwordHash);

    return {
      valid,
      needsRehash: valid,
    };
  }

  return {
    valid: false,
    needsRehash: false,
  };
};

module.exports = {
  hashPassword,
  verifyPassword,
};

import crypto from 'crypto';

const KEY_LENGTH = 64;

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password, storedPassword) {
  const [algorithm, salt, storedHash] = String(storedPassword || '').split('$');

  if (algorithm !== 'scrypt' || !salt || !storedHash) {
    return false;
  }

  const inputHash = crypto.scryptSync(password, salt, KEY_LENGTH);
  const savedHash = Buffer.from(storedHash, 'hex');

  return savedHash.length === inputHash.length && crypto.timingSafeEqual(savedHash, inputHash);
}


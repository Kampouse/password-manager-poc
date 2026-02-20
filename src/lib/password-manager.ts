/**
 * Secure Password Manager using NEAR FastKV Encrypted
 *
 * This module provides end-to-end encrypted password storage using:
 * - near-fastkv-encrypted for encrypted key-value storage on NEAR blockchain
 * - AES-256-GCM encryption (plaintext never leaves the device)
 * - OutLayer TEE for secure key wrapping
 *
 * Security Architecture:
 * 1. Client generates ephemeral AES-256 key locally
 * 2. Passwords are encrypted client-side before storage
 * 3. Only encrypted data (ciphertext) is stored on NEAR FastKV
 * 4. Keys are wrapped using OutLayer TEE
 */

import {
  PrivateKV,
  FastKVAdapter,
  OutLayerAdapter,
  MemoryStorageAdapter,
  MockTEEAdapter,
  createCryptoAdapter,
} from 'near-fastkv-encrypted';
import type { StorageAdapter, TEEAdapter } from 'near-fastkv-encrypted';

export interface PasswordData {
  title: string;
  website?: string;
  username: string;
  password: string;
  category?: string;
  notes?: string;
}

export interface PasswordMetadata {
  id: string;
  fastkvKey: string;
  title: string;
  website?: string;
  username: string;
  category: string;
  createdAt: Date;
  lastModified: Date;
  expiresAt?: Date;
  notes?: string;
}

const FASTKV_API_URL = import.meta.env.VITE_FASTKV_API_URL || 'https://near.garden';
const OUTLAYER_CONTRACT = import.meta.env.VITE_OUTLAYER_CONTRACT || 'outlayer.near';

/**
 * Initialize PrivateKV with NEAR wallet integration
 */
export async function initPasswordManager(
  accountId: string,
  signTransaction: (tx: any) => Promise<any>,
  options?: { useMock?: boolean }
): Promise<PrivateKV> {
  const useMock = options?.useMock ?? false;

  if (useMock || import.meta.env.MODE === 'test') {
    // Use mock adapters for testing
    return new PrivateKV({
      accountId,
      storage: new MemoryStorageAdapter(),
      tee: new MockTEEAdapter(),
    });
  }

  // Production configuration with real NEAR infrastructure
  return new PrivateKV({
    accountId,
    namespace: 'password-manager',
    groupSuffix: 'v1',
    storage: new FastKVAdapter({
      apiUrl: FASTKV_API_URL,
      accountId,
    }),
    tee: new OutLayerAdapter({
      signTransaction,
      outlayerContract: OUTLAYER_CONTRACT,
    }),
    crypto: createCryptoAdapter(),
  });
}

/**
 * Generate a unique FastKV key for a password entry
 */
export function generateFastKVKey(userId: string, entryId: string): string {
  return `pwd/${userId}/${entryId}`;
}

/**
 * Store an encrypted password in NEAR FastKV
 */
export async function storePassword(
  kv: PrivateKV,
  userId: string,
  entryId: string,
  passwordData: PasswordData
): Promise<{ txHash?: string }> {
  const fastkvKey = generateFastKVKey(userId, entryId);

  // Store the complete password data as encrypted JSON
  const plaintext = JSON.stringify(passwordData);

  return await kv.set(fastkvKey, plaintext);
}

/**
 * Retrieve and decrypt a password from NEAR FastKV
 */
export async function getPassword(
  kv: PrivateKV,
  userId: string,
  entryId: string
): Promise<PasswordData | null> {
  const fastkvKey = generateFastKVKey(userId, entryId);
  const plaintext = await kv.get(fastkvKey);

  if (!plaintext) {
    return null;
  }

  try {
    return JSON.parse(plaintext) as PasswordData;
  } catch (error) {
    console.error('Failed to parse password data:', error);
    return null;
  }
}

/**
 * Delete a password from NEAR FastKV
 */
export async function deletePassword(
  kv: PrivateKV,
  userId: string,
  entryId: string
): Promise<{ txHash?: string }> {
  const fastkvKey = generateFastKVKey(userId, entryId);
  return await kv.delete(fastkvKey);
}

/**
 * List all password keys for a user
 */
export async function listPasswordKeys(
  kv: PrivateKV,
  userId: string
): Promise<string[]> {
  const prefix = `pwd/${userId}/`;
  return await kv.list(prefix);
}

/**
 * Update an existing password
 */
export async function updatePassword(
  kv: PrivateKV,
  userId: string,
  entryId: string,
  updates: Partial<PasswordData>
): Promise<{ txHash?: string }> {
  const existing = await getPassword(kv, userId, entryId);

  if (!existing) {
    throw new Error('Password entry not found');
  }

  const updated = {
    ...existing,
    ...updates,
  };

  return await storePassword(kv, userId, entryId, updated);
}

/**
 * Calculate password strength
 */
export function calculatePasswordStrength(password: string): {
  strength: 'weak' | 'fair' | 'good' | 'strong';
  score: number;
  feedback: string[];
} {
  const feedback: string[] = [];
  let score = 0;

  // Length check
  if (password.length >= 12) {
    score += 25;
  } else if (password.length >= 8) {
    score += 15;
    feedback.push('Consider using a longer password (12+ characters)');
  } else {
    feedback.push('Password is too short (minimum 8 characters)');
  }

  // Character variety checks
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (hasLower) score += 15;
  else feedback.push('Add lowercase letters');

  if (hasUpper) score += 15;
  else feedback.push('Add uppercase letters');

  if (hasNumber) score += 15;
  else feedback.push('Add numbers');

  if (hasSpecial) score += 20;
  else feedback.push('Add special characters (!@#$%...)');

  // Bonus for no common patterns
  const commonPatterns = /(.)\1{2,}|123|abc|qwerty|password/i;
  if (commonPatterns.test(password)) {
    score -= 20;
    feedback.push('Avoid common patterns or repeated characters');
  }

  // Determine strength label
  let strength: 'weak' | 'fair' | 'good' | 'strong';
  if (score >= 80) strength = 'strong';
  else if (score >= 60) strength = 'good';
  else if (score >= 40) strength = 'fair';
  else strength = 'weak';

  return { strength, score: Math.max(0, score), feedback };
}

/**
 * Validate password data
 */
export function validatePasswordData(data: PasswordData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.title?.trim()) {
    errors.push('Title is required');
  }

  if (!data.username?.trim()) {
    errors.push('Username/Email is required');
  }

  if (!data.password?.trim()) {
    errors.push('Password is required');
  } else if (data.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }

  if (data.website && !isValidUrl(data.website)) {
    errors.push('Invalid website URL');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Check if string is a valid URL
 */
function isValidUrl(url: string): boolean {
  try {
    new URL(url.startsWith('http') ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generate a secure random password
 */
export function generateSecurePassword(options: {
  length?: number;
  includeUppercase?: boolean;
  includeLowercase?: boolean;
  includeNumbers?: boolean;
  includeSymbols?: boolean;
} = {}): string {
  const {
    length = 16,
    includeUppercase = true,
    includeLowercase = true,
    includeNumbers = true,
    includeSymbols = true,
  } = options;

  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let chars = '';
  let password = '';

  if (includeUppercase) chars += uppercase;
  if (includeLowercase) chars += lowercase;
  if (includeNumbers) chars += numbers;
  if (includeSymbols) chars += symbols;

  if (chars === '') {
    chars = lowercase + numbers; // Default fallback
  }

  // Generate password using crypto.getRandomValues for security
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);

  for (let i = 0; i < length; i++) {
    password += chars[array[i] % chars.length];
  }

  return password;
}

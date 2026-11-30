// Single source of truth for public profile links.
// Consumers must not read process.env directly.

export type SocialContact = {
  url: string;
  handle: string;
};

export type SocialLinks = {
  githubUrl: string;
  githubUsername: string;
  telegram: SocialContact | null;
  telegramAlt: SocialContact | null;
  telegramContacts: SocialContact[];
};

function normalizeUrl(raw: string | undefined, allowedHosts: string[]): string | null {
  const value = raw?.trim();
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

    url.hostname = url.hostname.replace(/^www\./i, '').toLowerCase();
    if (!allowedHosts.includes(url.hostname)) return null;

    url.hash = '';
    url.search = '';
    return url.toString().replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function pathHandle(url: string, pattern: RegExp): string {
  try {
    const segment = new URL(url).pathname.split('/').filter(Boolean)[0] ?? '';
    return pattern.test(segment) ? segment : '';
  } catch {
    return '';
  }
}

function normalizeUsername(raw: string | undefined, url: string, pattern: RegExp): string {
  const value = raw?.trim().replace(/^@+/, '') ?? '';
  if (value && pattern.test(value)) return value;
  return pathHandle(url, pattern);
}

function createTelegram(rawUrl: string | undefined, rawHandle: string | undefined): SocialContact | null {
  const url = normalizeUrl(rawUrl, ['t.me', 'telegram.me']);
  if (!url) return null;

  const username = normalizeUsername(rawHandle, url, /^[a-zA-Z0-9_]{3,32}$/);
  if (!username) return null;

  return {
    url: `https://t.me/${username}`,
    handle: `@${username}`,
  };
}

const githubProfile = normalizeUrl(process.env.NEXT_PUBLIC_GITHUB_URL, ['github.com']);
const githubUsername = githubProfile
  ? normalizeUsername(process.env.NEXT_PUBLIC_GITHUB_USERNAME, githubProfile, /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/)
  : '';
const githubUrl = githubUsername ? `https://github.com/${githubUsername}` : '';

const telegram = createTelegram(
  process.env.NEXT_PUBLIC_TELEGRAM_URL,
  process.env.NEXT_PUBLIC_TELEGRAM_HANDLE,
);
const telegramAlt = createTelegram(
  process.env.NEXT_PUBLIC_TELEGRAM_ALT_URL,
  process.env.NEXT_PUBLIC_TELEGRAM_ALT_HANDLE,
);

const telegramContacts = [telegram, telegramAlt].filter(
  (contact): contact is SocialContact => contact !== null,
);

export const social: SocialLinks = {
  githubUrl,
  githubUsername,
  telegram,
  telegramAlt,
  telegramContacts,
};
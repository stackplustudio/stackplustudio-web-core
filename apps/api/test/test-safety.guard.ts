const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

const FORBIDDEN_HOST_SUFFIXES = [
  '.supabase.co',
  '.pooler.supabase.com',
  '.rds.amazonaws.com',
  '.database.azure.com',
  '.cockroachlabs.cloud',
];

function isExplicitTestDbName(pathname: string): boolean {
  const dbName = pathname.replace(/^\/+/, '').toLowerCase();
  if (!dbName) {
    return false;
  }
  return (
    dbName === 'test' ||
    dbName === 'testdb' ||
    dbName.endsWith('_test') ||
    dbName.endsWith('-test') ||
    dbName.includes('_test_') ||
    dbName.includes('-test-')
  );
}

/**
 * Mandatory safety check before running database-touching tests.
 * Parses DATABASE_URL strictly, validates exact hostname, and never prints
 * the raw connection string (prevents credential leakage).
 */
export function assertSafeTestDatabase(url?: string): void {
  const dbUrl = url ?? process.env.DATABASE_URL ?? '';

  if (!dbUrl) {
    throw new Error(
      '[TestSafetyGuard] DATABASE_URL is not set. Integration tests require a dedicated test database.',
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(dbUrl);
  } catch {
    throw new Error(
      '[TestSafetyGuard] FATAL: DATABASE_URL is not a valid URL. Aborting test run.',
    );
  }

  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    throw new Error(
      '[TestSafetyGuard] FATAL: DATABASE_URL must use the postgresql:// protocol.',
    );
  }

  const hostname = parsed.hostname.toLowerCase();

  for (const suffix of FORBIDDEN_HOST_SUFFIXES) {
    if (hostname === suffix.slice(1) || hostname.endsWith(suffix)) {
      throw new Error(
        `[TestSafetyGuard] FATAL: Refusing to run tests against remote host "${hostname}". Use a dedicated local or authorized test database.`,
      );
    }
  }

  if (LOCAL_HOSTNAMES.has(hostname)) {
    return;
  }

  const isNeonHost = hostname.endsWith('.neon.tech');
  if (isNeonHost) {
    const allowRemote = process.env.ALLOW_REMOTE_TEST_DB === 'true';
    const safeDbName = isExplicitTestDbName(parsed.pathname);

    if (allowRemote && safeDbName) {
      return;
    }

    throw new Error(
      `[TestSafetyGuard] FATAL: Refusing to run tests against Neon host "${hostname}" without explicit ALLOW_REMOTE_TEST_DB=true and a dedicated test database name (e.g. *_test, *-test, testdb).`,
    );
  }

  throw new Error(
    `[TestSafetyGuard] FATAL: Hostname "${hostname}" is not a verified local test host (localhost, 127.0.0.1, ::1).`,
  );
}

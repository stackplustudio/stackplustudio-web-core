import { assertSafeTestDatabase } from './test-safety.guard';

describe('TestSafetyGuard', () => {
  const originalAllowRemote = process.env.ALLOW_REMOTE_TEST_DB;

  afterEach(() => {
    if (originalAllowRemote === undefined) {
      delete process.env.ALLOW_REMOTE_TEST_DB;
    } else {
      process.env.ALLOW_REMOTE_TEST_DB = originalAllowRemote;
    }
  });

  it('should abort if DATABASE_URL is empty', () => {
    expect(() => assertSafeTestDatabase('')).toThrow(/DATABASE_URL is not set/);
  });

  it('should abort on invalid URL without leaking credentials', () => {
    expect(() => assertSafeTestDatabase('not-a-url-secret-password')).toThrow(
      /not a valid URL/,
    );
    try {
      assertSafeTestDatabase('not-a-url-secret-password');
    } catch (err) {
      expect((err as Error).message).not.toContain('secret-password');
    }
  });

  it('should abort if DATABASE_URL points to supabase pooler', () => {
    const remoteUrl =
      'postgresql://postgres:supersecret@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres';
    expect(() => assertSafeTestDatabase(remoteUrl)).toThrow(/remote host/);
    try {
      assertSafeTestDatabase(remoteUrl);
    } catch (err) {
      expect((err as Error).message).not.toContain('supersecret');
    }
  });

  it('should reject lookalike host bypass containing localhost in query string', () => {
    const bypassUrl =
      'postgresql://user:pass@prod.example.com:5432/main?host=localhost';
    expect(() => assertSafeTestDatabase(bypassUrl)).toThrow(
      /not a verified local test host/,
    );
  });

  it('should reject neon.tech by default without explicit opt-in', () => {
    const neonUrl = 'postgresql://user:pass@ep-cool-db.neon.tech/neondb';
    expect(() => assertSafeTestDatabase(neonUrl)).toThrow(/Neon host/);
  });

  it('should reject neon.tech when opt-in is set but database name is not a test DB', () => {
    process.env.ALLOW_REMOTE_TEST_DB = 'true';
    const neonUrl = 'postgresql://user:pass@ep-cool-db.neon.tech/production';
    expect(() => assertSafeTestDatabase(neonUrl)).toThrow(/Neon host/);
  });

  it('should allow neon.tech when opt-in is true and database name is explicitly a test DB', () => {
    process.env.ALLOW_REMOTE_TEST_DB = 'true';
    const neonTestUrl =
      'postgresql://user:pass@ep-test-branch.us-east-2.aws.neon.tech/stackplus_test';
    expect(() => assertSafeTestDatabase(neonTestUrl)).not.toThrow();
  });

  it('should allow localhost connection strings', () => {
    expect(() =>
      assertSafeTestDatabase(
        'postgresql://postgres:postgres@localhost:5432/testdb',
      ),
    ).not.toThrow();
  });

  it('should allow 127.0.0.1 connection strings', () => {
    expect(() =>
      assertSafeTestDatabase(
        'postgresql://postgres:postgres@127.0.0.1:5432/testdb',
      ),
    ).not.toThrow();
  });
});

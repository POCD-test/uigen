// @vitest-environment node
import { vi, test, expect, beforeEach } from "vitest";
import { jwtVerify } from "jose";

// Mock server-only to be a no-op
vi.mock("server-only", () => ({}));

// Mock next/headers cookies
const mockCookieStore = {
  set: vi.fn(),
  get: vi.fn(),
  delete: vi.fn(),
};
vi.mock("next/headers", () => ({
  cookies: vi.fn(() => Promise.resolve(mockCookieStore)),
}));

const { createSession, getSession, deleteSession } = await import(
  "@/lib/auth"
);

const JWT_SECRET = new TextEncoder().encode("development-secret-key");

beforeEach(() => {
  vi.clearAllMocks();
});

test("createSession sets an httpOnly cookie with a valid JWT", async () => {
  await createSession("user-123", "test@example.com");

  expect(mockCookieStore.set).toHaveBeenCalledOnce();

  const [name, token, options] = mockCookieStore.set.mock.calls[0];
  expect(name).toBe("auth-token");
  expect(typeof token).toBe("string");

  // Verify the token is a valid JWT with the expected payload
  const { payload } = await jwtVerify(token, JWT_SECRET);
  expect(payload.userId).toBe("user-123");
  expect(payload.email).toBe("test@example.com");
  expect(payload.expiresAt).toBeDefined();

  // Verify cookie options
  expect(options.httpOnly).toBe(true);
  expect(options.sameSite).toBe("lax");
  expect(options.path).toBe("/");
  expect(options.expires).toBeInstanceOf(Date);

  // Expires ~7 days from now
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  const diff = options.expires.getTime() - Date.now();
  expect(diff).toBeGreaterThan(sevenDaysMs - 5000);
  expect(diff).toBeLessThanOrEqual(sevenDaysMs);
});

test("createSession sets secure cookie in production", async () => {
  vi.stubEnv("NODE_ENV", "production");

  await createSession("user-123", "test@example.com");

  const options = mockCookieStore.set.mock.calls[0][2];
  expect(options.secure).toBe(true);

  vi.unstubAllEnvs();
});

test("createSession does not set secure cookie in development", async () => {
  vi.stubEnv("NODE_ENV", "development");

  await createSession("user-123", "test@example.com");

  const options = mockCookieStore.set.mock.calls[0][2];
  expect(options.secure).toBe(false);

  vi.unstubAllEnvs();
});

test("getSession returns payload from a valid token", async () => {
  // First create a session to get a real token
  await createSession("user-456", "hello@example.com");
  const token = mockCookieStore.set.mock.calls[0][1];

  // Mock cookie get to return that token
  mockCookieStore.get.mockReturnValue({ value: token });

  const session = await getSession();
  expect(session).not.toBeNull();
  expect(session!.userId).toBe("user-456");
  expect(session!.email).toBe("hello@example.com");
});

test("getSession returns null when no cookie exists", async () => {
  mockCookieStore.get.mockReturnValue(undefined);

  const session = await getSession();
  expect(session).toBeNull();
});

test("getSession returns null for an invalid token", async () => {
  mockCookieStore.get.mockReturnValue({ value: "not-a-valid-jwt" });

  const session = await getSession();
  expect(session).toBeNull();
});

test("deleteSession removes the auth cookie", async () => {
  await deleteSession();

  expect(mockCookieStore.delete).toHaveBeenCalledWith("auth-token");
});

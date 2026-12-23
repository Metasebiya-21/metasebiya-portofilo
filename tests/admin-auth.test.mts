import { test } from "node:test";
import assert from "node:assert/strict";

process.env.ADMIN_SESSION_TOKEN = "test-secret-for-unit-tests";
const { createAdminSessionToken, validateAdminSessionToken } = await import("../src/lib/admin-auth");

test("valid token round-trips to the user id", () => {
  const token = createAdminSessionToken(42)!;
  assert.equal(validateAdminSessionToken(token), 42);
});

test("tampered or garbage tokens are rejected", () => {
  const decoded = Buffer.from(createAdminSessionToken(42)!, "base64url").toString();
  const forged = Buffer.from(decoded.replace(/^42\./, "1.")).toString("base64url");
  assert.equal(validateAdminSessionToken(forged), null);
  assert.equal(validateAdminSessionToken("not-a-token"), null);
});

test("expired tokens are rejected", (t) => {
  const token = createAdminSessionToken(42)!;
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() + 13 * 60 * 60 * 1000 });
  assert.equal(validateAdminSessionToken(token), null);
});

test("missing secret throws in production", async () => {
  const env = process.env as Record<string, string | undefined>;
  const saved = { token: env.ADMIN_SESSION_TOKEN, nodeEnv: env.NODE_ENV };
  delete env.ADMIN_SESSION_TOKEN;
  env.NODE_ENV = "production";
  try {
    assert.throws(() => createAdminSessionToken(1), /must be set in production/);
  } finally {
    env.ADMIN_SESSION_TOKEN = saved.token;
    env.NODE_ENV = saved.nodeEnv;
  }
});

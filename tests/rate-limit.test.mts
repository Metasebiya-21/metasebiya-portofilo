import { test } from "node:test";
import assert from "node:assert/strict";

delete process.env.REDIS_URL;
delete process.env.CLOUDFLARE_API_TOKEN;
const { isRateLimited, SESSION_ID_PATTERN } = await import("../src/lib/rate-limit");

const req = (ip: string) => new Request("http://x", { headers: { "x-forwarded-for": `${ip}, 10.0.0.1` } });

test("blocks after the per-minute limit, per IP and scope", async () => {
  for (let i = 0; i < 3; i++) assert.equal(await isRateLimited("t", req("1.1.1.1"), 3), false);
  assert.equal(await isRateLimited("t", req("1.1.1.1"), 3), true);
  assert.equal(await isRateLimited("t", req("2.2.2.2"), 3), false);
  assert.equal(await isRateLimited("other", req("1.1.1.1"), 3), false);
});

test("session id pattern accepts generated ids only", () => {
  assert.ok(SESSION_ID_PATTERN.test(crypto.randomUUID()));
  assert.ok(!SESSION_ID_PATTERN.test("short"));
  assert.ok(!SESSION_ID_PATTERN.test("../../etc/passwd-aaaa"));
});

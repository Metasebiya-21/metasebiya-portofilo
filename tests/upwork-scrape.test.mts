import { test } from "node:test";
import assert from "node:assert/strict";
import { proposalId } from "../scripts/upwork/scrape-proposals.ts";

test("proposalId extracts ids only from proposal detail links", () => {
  assert.equal(proposalId("https://www.upwork.com/nx/proposals/1712345678901234567"), "1712345678901234567");
  assert.equal(proposalId("https://www.upwork.com/nx/proposals/1712345678901234567?success"), "1712345678901234567");
  assert.equal(proposalId("https://www.upwork.com/nx/proposals/archived"), null);
  assert.equal(proposalId("https://www.upwork.com/nx/proposals/"), null);
});

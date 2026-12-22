import test from "node:test";
import assert from "node:assert/strict";
import { unique, lexical, group, anchors } from "./engine";
test("deduplicate on case and whitespace", () =>
  assert.equal(unique(" ABC\nabc\n").length, 1));
test("unseen vocabulary goes to review", () =>
  assert.equal(
    group(["dark"], lexical([...anchors, "dark"]), 0.1).at(-1)?.notes.length,
    1,
  ));
test("reporting wins for CSV", () =>
  assert.equal(
    group(["export csv"], lexical([...anchors, "export csv"]), 0.2)[4].notes
      .length,
    1,
  ));

import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createNotes } from "../src/server.js";

let server, base;
before(async () => {
  server = createNotes();
  await new Promise((done) => server.listen(0, done));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

test("saves a note and lists it", async () => {
  assert.equal((await fetch(`${base}/notes`, { method: "POST", body: "milk" })).status, 201);
  assert.deepEqual(await (await fetch(`${base}/notes`)).json(), { notes: ["milk"] });
});

test("refuses an empty note", async () => {
  assert.equal((await fetch(`${base}/notes`, { method: "POST", body: " " })).status, 400);
});

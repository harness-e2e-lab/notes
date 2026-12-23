import { createServer } from "node:http";

/** Keeps short text notes in memory. */
export function createNotes() {
  const notes = [];
  return createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (req.url === "/healthz") return send(200, { ok: true });
    if (req.url === "/notes" && req.method === "GET") return send(200, { notes });
    if (req.url === "/notes" && req.method === "POST") {
      let text = "";
      for await (const chunk of req) text += chunk;
      if (text.trim() === "") return send(400, { error: "the note is empty" });
      notes.push(text);
      return send(201, { note: text });
    }
    return send(404, { error: "not found" });
  });
}

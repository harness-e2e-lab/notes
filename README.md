# notes

A tiny service that keeps short text notes in memory, for end-to-end tests of the ai-harness.

`npm start` listens on `PORT` (default 8080); `GET /healthz` answers when it is up.
Restarting it clears the notes.

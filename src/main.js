import { createNotes } from "./server.js";

createNotes().listen(Number(process.env.PORT ?? 8080));

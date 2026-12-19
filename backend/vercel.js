// Entrypoint wrapper for Vercel Services so entrypoint validation passes before buildCommand runs.
// buildCommand generates ./dist/server.js (single bundled CJS file).
module.exports = require("./dist/server.js");

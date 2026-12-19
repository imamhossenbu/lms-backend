// Vercel entry: every request goes to the Nest app, compiled to dist/ by the build command first.
// Locally and on a plain server, dist/main.js listens instead.
module.exports = require("../dist/serverless").default;

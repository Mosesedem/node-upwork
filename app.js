// Use ts-node to run TypeScript files at runtime
require("ts-node/register");
// load any runtime helper side-effects (css detection, etc.)
require("./helpers/css.ts");
// start the main server (TypeScript)
require("./app-server.ts");

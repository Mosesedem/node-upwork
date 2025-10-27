// Dynamically require the environment-specific config (falls back to production)
const env = process.env.NODE_ENV || "production";
let cfg: any;
try {
  // use require to preserve runtime dynamic loading
  cfg = require("./" + env);
} catch (err) {
  cfg = require("./production");
}
export default cfg.default || cfg;

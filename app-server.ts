import express from "express";
import hogan from "hogan-express";
import * as http_module from "http";
import bodyParser from "body-parser";
import compression from "compression";
import _ from "lodash";
import config from "./config";
import Cosmic from "cosmicjs";

// Create Cosmic bucket (keeps same logic). If config is missing, provide a local stub
let bucket: any;
if (!config || !config.COSMIC_BUCKET) {
  console.warn(
    "COSMIC_BUCKET not set — using a stub bucket. Set COSMIC_BUCKET in env to connect to Cosmic."
  );
  bucket = {
    getObjects: async () => ({ objects: [] }),
    getObject: async (_: any) => ({ object: {} }),
    addObject: async (obj: any) => ({ object: obj }),
  };
} else {
  const api: any = Cosmic();
  bucket = api.bucket({
    slug: config.COSMIC_BUCKET,
    read_key: config.COSMIC_READ_KEY,
    write_key: config.COSMIC_WRITE_KEY,
  });
}

const app = express();

app.use(bodyParser.json());
app.use(compression());
app.engine("html", hogan);
app.set("views", __dirname + "/views");
app.set("port", process.env.PORT || 3000);
app.use(express.static(__dirname + "/public"));
app.use((req: any, res: any, next: any) => {
  if (req.url === "/favicon.ico") return res.end();
  // Set global variables
  res.locals.year = new Date().getFullYear();
  // Set dev flag
  if (process.env.NODE_ENV === "development") res.locals.is_dev = true;
  next();
});

const partials = {
  header: "partials/header",
  footer: "partials/footer",
};

// Load routes (keep same call signature)
import registerRoutes from "./routes";
registerRoutes(app, config, bucket, partials, _);

const server = http_module.createServer(app);
server.listen(app.get("port"), () => {
  console.info("==> 🌎  Go to http://localhost:%s", app.get("port"));
});

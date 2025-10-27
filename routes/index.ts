import home from "./home";
import blog from "./blog";
import contact from "./contact";
import search from "./search";
import faqs from "./faqs";
import docs from "./docs";
import page from "./page";

export default function registerRoutes(
  app: any,
  config: any,
  bucket: any,
  partials: any,
  _: any
) {
  home(app, config, bucket, partials, _);
  blog(app, config, bucket, partials, _);
  contact(app, config, bucket, partials, _);
  search(app, config, bucket, partials, _);
  faqs(app, config, bucket, partials, _);
  docs(app, config, bucket, partials, _);
  page(app, config, bucket, partials, _); // Keep page route last (catch-all)
}

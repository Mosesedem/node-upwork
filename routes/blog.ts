export default function (
  app: any,
  config: any,
  bucket: any,
  partials: any,
  _: any
) {
  app.get("/blog", async (req: any, res: any) => {
    try {
      const response = await bucket.getObjects();
      const objects = response.objects;
      res.locals.globals = (await import("../helpers/globals")).default(
        objects,
        _
      );
      const page = _.find(objects, { slug: "blog" });
      res.locals.page = page || { title: "Blog", content: "" };
      const blogs = _.filter(objects, { type_slug: "blogs" });
      blogs.forEach((blog: any, i: number) => {
        blogs[i].timestamp = new Date(blog.created).getTime();
      });
      res.locals.blogs = blogs;
      return res.render("blog.html", {
        partials,
      });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .send({ status: "error", message: "Yikes, something went wrong!" });
    }
  });
  app.get("/blog/:slug", async (req: any, res: any) => {
    const slug = req.params.slug;
    try {
      const response = await bucket.getObjects();
      const objects = response.objects;
      res.locals.globals = (await import("../helpers/globals")).default(
        objects,
        _
      );
      const page = _.find(objects, { slug });
      if (!page) {
        res.locals.page = _.find(objects, { slug: "404-page-not-found" });
        return res.status(404).render("404.html", {
          partials,
        });
      }
      res.locals.page = page;
      res.locals.page.timestamp = new Date(res.locals.page.created).getTime();
      if (!res.locals.page) {
        return res.status(404).render("404.html", {
          partials,
        });
      }
      return res.render("blog-single.html", {
        partials,
      });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .send({ status: "error", message: "Yikes, something went wrong!" });
    }
  });
}

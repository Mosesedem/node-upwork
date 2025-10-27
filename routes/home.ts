export default function (
  app: any,
  config: any,
  bucket: any,
  partials: any,
  _: any
) {
  app.get("/", async (req: any, res: any) => {
    try {
      const response = await bucket.getObjects();
      const objects = response.objects;
      res.locals.globals = (await import("../helpers/globals")).default(
        objects,
        _
      );
      const page = _.find(objects, { slug: "home" });
      res.locals.page = page || { title: "Home", metadata: { carousel: [] } };
      const carousel_items =
        (page && page.metadata && page.metadata.carousel) || [];
      carousel_items.forEach((item: any, i: number) => {
        if (i === 0) item.is_first = true;
        item.index = i;
      });
      return res.render("index.html", {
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

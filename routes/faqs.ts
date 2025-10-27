export default function (
  app: any,
  config: any,
  bucket: any,
  partials: any,
  _: any
) {
  app.get("/faqs", async (req: any, res: any) => {
    try {
      const response = await bucket.getObjects();
      const objects = response.objects;
      res.locals.globals = (await import("../helpers/globals")).default(
        objects,
        _
      );
      const page = _.find(objects, { slug: "faqs" });
      res.locals.page = page || { title: "FAQs", content: "" };
      return res.render("faqs.html", {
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

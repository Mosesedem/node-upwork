const globals = (objects: any[], _: any) => {
  const result: any = {};
  result.header = _.find(objects, { slug: "header" });
  result.nav = _.find(objects, { slug: "nav" });
  result.social = _.find(objects, { slug: "social" });
  result.contact_info = _.find(objects, { slug: "contact-info" });
  result.footer = _.find(objects, { slug: "footer" });
  return result;
};
export default globals;

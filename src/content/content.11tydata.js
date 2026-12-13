// Page address, language, order etc. are derived from the file name and folder,
// so the CMS only has to deal with the texts. Addresses are listed in src/_data/pagemap.json.
const pages = require("../_data/pagemap.json");
const lang = (d) => d.page.filePathStem.split("/")[2];
module.exports = {
  layout: "layout.njk",
  eleventyComputed: {
    lang,
    key: (d) => d.page.fileSlug,
    permalink: (d) => pages[d.page.fileSlug].slugs[lang(d)],
    order: (d) => pages[d.page.fileSlug].order,
    hero: (d) => Boolean(pages[d.page.fileSlug].hero),
    footer: (d) => Boolean(pages[d.page.fileSlug].footer),
  },
};

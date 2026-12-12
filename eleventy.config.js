const yaml = require("js-yaml");
const MarkdownIt = require("markdown-it");
const md = new MarkdownIt({ html: true, breaks: true });

module.exports = function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.ignores.add("src/static/**");

  // Markdown -> HTML. [[text]] becomes a yellow "to do" marker.
  eleventyConfig.addFilter("md", (s) =>
    s ? md.render(String(s)).replace(/\[\[(.+?)\]\]/g, '<span class="todo">$1</span>') : ""
  );
  eleventyConfig.addFilter("nbsp", (s) => String(s).replace(/ /g, "\u00a0"));
  const byOrder = (a, b) => a.data.order - b.data.order;
  eleventyConfig.addFilter("navFor", (items, lang) =>
    items.filter((i) => i.data.lang === lang && i.data.nav).sort(byOrder));
  eleventyConfig.addFilter("footerFor", (items, lang) =>
    items.filter((i) => i.data.lang === lang && i.data.footer).sort(byOrder));
  eleventyConfig.addFilter("altUrl", (items, key, lang) => {
    const p = items.find((i) => i.data.key === key && i.data.lang === lang);
    return p ? p.url : "/";
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
};

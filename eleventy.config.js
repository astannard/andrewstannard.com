import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: "en-GB",
      title: "Andrew Stannard",
      subtitle: "Products, approaches, thoughts and ideas.",
      base: "https://andrewstannard.com/",
      author: { name: "Andrew Stannard" },
    },
  });

  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("shortDate", (d) => fmt(d, { day: "2-digit", month: "short", year: "numeric" }));
  eleventyConfig.addFilter("longDate", (d) => fmt(d, { day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("readingTime", (html = "") => {
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 220))} min read`;
  });
  eleventyConfig.addFilter("cssVars", (obj = {}) =>
    Object.entries(obj).map(([k, v]) => `--${k}:${v};`).join("")
  );
  eleventyConfig.addFilter("statusClass", (s = "") =>
    ({ live: "b", buried: "k", experiment: "k" })[s.toLowerCase()] || ""
  );
  eleventyConfig.addFilter("limit", (arr = [], n) => arr.slice(0, n));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    // GitHub Actions sets PATH_PREFIX when the site is served from /repo-name/
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}

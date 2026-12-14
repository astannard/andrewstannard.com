---
title: PixelPeas
order: 1
status: Live
art: "gen:5"
link: https://pixelpeas.com/
summary: Free little tools for app makers. Icons, favicons and store screenshots, made in the browser, and built so AI agents can drive them too.
facts: { What: "Free browser tools", For: "App and web makers", Price: "Free, no sign-up", AI: "WebMCP + agent API" }
cover: /assets/img/projects/pixelpeas-home.jpg
shots:
  - { src: /assets/img/projects/pixelpeas-icons.jpg, caption: "App Icon & Favicon Generator, with live iOS, Android and web previews." }
  - { src: /assets/img/projects/pixelpeas-screens.jpg, caption: "Store Screenshot Framer in its panoramic layout. Both tools are callable by AI agents." }
---

PixelPeas is a pod of small, free tools for the boring jobs around shipping an app. Right now there are two. The **App Icon & Favicon Generator** turns one square image into every icon iOS, Android and the web want, including an Xcode asset catalogue, adaptive Android icons, a multi-size `.ico`, a web manifest and the `<head>` tags to paste in. The **Store Screenshot Framer** wraps raw screenshots in a headline and a device bezel and exports them at the exact App Store and Google Play sizes.

Everything runs in the browser. There's no account, no watermark, no upload and no usage limit. Your files never leave your machine.

## Why it exists

Every time I shipped an app I lost an afternoon to icon sizes and screenshot templates. The tools that did it either wanted a login, a subscription or my artwork on their server. None of that is necessary. A browser can resize an image and zip a folder perfectly well.

So the rules were simple:

- **Free, and actually free.** No "pro" export hiding behind the useful button.
- **Local only.** Unreleased app art is sensitive. If nothing is uploaded, there's nothing to leak and no privacy policy to argue about.
- **One job per tool.** Each pea does one thing well. New tools get added when they're ready, not to fill a menu.

## Built for AI agents, not just people

This is the bit I find most interesting. More and more of the boring work around shipping is going to be done by an AI assistant sitting in the browser. Most websites are hostile to that. The agent has to guess at buttons, wait for animations and hope a file picker works.

PixelPeas treats the agent as a first-class user. Every tool publishes a set of named actions with proper input schemas, the same way an API would:

- In browsers that support **WebMCP** (Chrome's `document.modelContext`), the tools register themselves as WebMCP tools, so an assistant can discover and call them directly.
- Where WebMCP isn't available, any agent that can run JavaScript on the page can call `PixelPeasAgent.list()` to see the actions, then `await PixelPeasAgent.call("name", {...})` to run one.
- A plain-text [`llms.txt`](https://pixelpeas.com/llms.txt) explains all of this to any model that lands on the site.

The icon generator exposes actions like `icon_load_image`, `icon_set_options`, `icon_preview` and `icon_download_pack`. The screenshot framer has `screenshots_set_style`, `screenshots_add_slide`, `screenshots_preview` and `screenshots_download`, plus a `screenshots_get_status` that returns the current state and every valid option, so the agent never has to guess.

That means you can say to your assistant "make my store screenshots from these five PNGs, dark background, big headline style, and write the captions from the release notes", and it can actually do it, end to end, while you watch.

```js
await PixelPeasAgent.call("screenshots_set_style", {
  size: "1290x2796", layout: "bigtext", font: "bebas", deviceFrame: "midnight"
});
await PixelPeasAgent.call("screenshots_add_slide", {
  screenshot: "http://localhost:8080/shot-1.png",
  headline: "Film it in one take"
});
await PixelPeasAgent.call("screenshots_download", {});
```

## The calls that mattered

**Keep the privacy promise, even for agents.** Images are passed to the tools as links or `data:` URLs and read inside the browser. Links can point at `localhost`, so an agent can hand over files straight from your project folder through a tiny static server, and still nothing is uploaded anywhere. Making AI work with the tool didn't mean adding a server.

**Return state, not just success.** An agent that can ask "what's set right now and what are my options?" makes far fewer mistakes than one that fires blind. `get_status` style actions were the single best addition.

**Keep the human UI as the fallback.** Without WebMCP or JavaScript access, an agent can still use the labelled file inputs like a person would. Good accessibility and good agent support turned out to be mostly the same work.

## What's next

More peas. The test for a new tool is the same as the first two: a job I keep doing by hand, that a browser can do on its own, that an agent should be able to call.

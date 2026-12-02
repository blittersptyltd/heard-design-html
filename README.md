# Heard design system

The [design site](https://blittersptyltd.github.io/heard-design-html/) brings together the [brand reference](https://blittersptyltd.github.io/heard-design-html/reference/index.html) and the [product component gallery](https://blittersptyltd.github.io/heard-design-html/components/).

Foundations and components share the same navigation and visual tokens in `assets/system.css`. The foundation sections link directly to product examples and the [developer guides](https://developers.heardme.app/docs/getting-started). The gallery shows content warnings, the post composer, People and Herd cards, the conversation list and agent access. Each example includes two states, light and dark previews and a link to the Storybook fixture used to capture it. Open the fixture in the Heard application’s Storybook to interact with the component.

## Refresh the previews

These images were captured from [Heard revision 1a504ac](https://github.com/blittersptyltd/heard/tree/1a504ac476fb4207f0c3b5b4b4ff1768c4b5dc1a). In a prepared Heard application checkout, start the web Storybook:

```sh
pnpm --filter web storybook
```

With Playwright Chromium installed in that checkout, run the capture script from this design repository. Pass the address printed by Storybook if it uses another port.

```sh
node scripts/capture-components.mjs /path/to/heard http://localhost:6006
```

When updating to a newer Heard revision, review the images, captions, image dimensions and source links in `components/index.html` together. To preview the site locally, open `index.html` or serve this directory with a static HTTP server.

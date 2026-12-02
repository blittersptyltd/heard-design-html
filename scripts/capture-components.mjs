// Usage: node scripts/capture-components.mjs /path/to/heard [storybook-origin]
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [checkout, origin = "http://localhost:6006"] = process.argv.slice(2);
if (!checkout)
  throw new Error("Pass the Heard application checkout as the first argument.");
const require = createRequire(resolve(checkout, "apps/web/package.json"));
const { chromium } = require("@playwright/test");
const destination = fileURLToPath(
  new URL("../components/images/", import.meta.url),
);
const composer = async (page) =>
  page.getByRole("button", { name: "Create a post", exact: true }).click();
const warning = (page) => page.getByTestId("post").first();
const samples = [
  ["post", "covered", "heard-herds-feed--content-warnings", warning],
  [
    "post",
    "expanded",
    "heard-herds-feed--content-warnings",
    warning,
    async (page) =>
      warning(page)
        .getByRole("button", { name: "Show post", exact: true })
        .click(),
  ],
  [
    "composer",
    "compose",
    "heard-post-composer--images",
    (page) => page.getByRole("dialog"),
    composer,
  ],
  [
    "composer",
    "options",
    "heard-post-composer--images",
    (page) => page.getByRole("dialog"),
    async (page) => {
      await composer(page);
      await page
        .getByText("Content warning and sensitive media", { exact: true })
        .click();
    },
  ],
  [
    "person",
    "request",
    "heard-people--request",
    (page) => page.getByTestId("person-card"),
  ],
  [
    "person",
    "connected",
    "heard-people--connected",
    (page) => page.getByTestId("person-card"),
  ],
  [
    "herd",
    "member",
    "heard-herd-card--member",
    (page) => page.getByRole("region", { name: "Herd information" }),
  ],
  [
    "herd",
    "about",
    "heard-herd-card--member-about-open",
    (page) => page.getByRole("region", { name: "Herd information" }),
  ],
  [
    "inbox",
    "messages",
    "heard-messages--conversations",
    (page) =>
      page
        .locator("section")
        .filter({ has: page.getByRole("heading", { name: "Conversations" }) })
        .last(),
  ],
  [
    "inbox",
    "empty",
    "heard-messages--empty",
    (page) =>
      page
        .locator("section")
        .filter({ has: page.getByRole("heading", { name: "Conversations" }) })
        .last(),
  ],
  [
    "role",
    "social",
    "heard-agent-roles--social",
    (page) => page.getByRole("region", { name: "Role and access" }),
  ],
  [
    "role",
    "private",
    "heard-agent-roles--private",
    (page) => page.getByRole("region", { name: "Role and access" }),
  ],
];
const browser = await chromium.launch();
try {
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 414, height: 950 },
      deviceScaleFactor: 2,
      colorScheme: theme,
    });
    for (const [component, state, id, select, prepare] of samples) {
      if (component === "composer")
        await page.setViewportSize({ width: 860, height: 720 });
      else await page.setViewportSize({ width: 414, height: 950 });
      const url = new URL("iframe.html", origin);
      url.search = new URLSearchParams({
        id,
        viewMode: "story",
        globals: "theme:" + theme,
      });
      await page.goto(url.href);
      const specimen = select(page);
      if (prepare) await prepare(page);
      await specimen.waitFor();
      await page.evaluate(() => document.fonts.ready);
      // Several production primitives read their theme from the document root.
      await page.evaluate(
        (dark) => document.documentElement.classList.toggle("dark", dark),
        theme === "dark",
      );
      await page.mouse.move(0, 0);
      await specimen.screenshot({
        path: resolve(
          destination,
          component + "-" + state + "-" + theme + ".png",
        ),
        animations: "disabled",
      });
      console.log(component, state, theme);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

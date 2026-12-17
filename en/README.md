# Interactive Experience example gallery (en)

This directory is a static website. For GitHub Pages, configure the source to use the `docs` branch and its root directory. The root `index.html` currently redirects to the Brazilian Portuguese gallery; the English gallery is available at `en/index.html`.

## Organization

- `catalog.json`: list of the eight categories and their manifests.
- `<category>/examples.json`: catalog of examples, their descriptions and paths.
- `<category>/<slug>.html`: self-contained HTML examples for the seven general categories.
- `games/examples.json`: consolidated game index used by the Games tab of the gallery.
- `game-<type>/examples.json`: list of examples for that game type.
- `game-<type>/<name>.html`: a complete HTML file for each example of that type, with its own CSS and JavaScript.
- `app.js` and `styles.css`: the gallery interface only.

To register a game, create `game-<type>/<name>.html` and add it to both `game-<type>/examples.json` and the `games/examples.json` index. The tests check that both lists agree. Other content types remain in `<category>/<name>.html` and use their category's `examples.json`. The website loads only the selected category's catalog; you do not need to edit `app.js` to add an example.

## Manifest fields

`version` (1), `category`, `title`, `description`, and `examples` (array). Each example has `id`, `title`, `description`, `howItWorks`, `path`, `minutes`, `features`, and `prompt`; games may also have `subtype`. The `path` field must follow `category/name.html` for the seven general modes or `game-<type>/name.html` for games. It is relative to `en/`, with no `../`, external URLs or absolute paths. See also `manifest.schema.json`.

## Previews and security

The cards display a **1024 × 640 pixel** iframe with `transform: scale(...)` based on the card width; this preserves the actual layout of the example without attempting to rewrite its HTML. The iframe is isolated with `sandbox="allow-scripts"`, **without** `allow-same-origin`, as is the enlarged preview. Card iframes are loaded on demand. Categories with 20 or more matching items are paginated, with nine items per page. The enlarged preview lets you try the controls, open the HTML in another tab, and view and copy the source code.

The examples are demonstrations independent of Moodle. A quiz, survey or game result in the gallery is **local to the browser and is not a grade, recorded response or completion in Moodle**. For persistence, real assessments and publication, integrate the HTML into the official workflow and consult [API.md](https://github.com/EduardoKrausME/moodle-mod_mcp/blob/master/.chatgpt/API.md). Do not include tokens, secrets or private URLs in the examples.

The `games/*.html` files have been moved into their respective directories. The `games/` directory remains solely as the gallery index, and each game type can contain as many examples as needed.

## Local testing

From the root of the `docs` branch, run `python3 -m http.server 8000` and open `http://localhost:8000/en/`. Do not open `index.html` using `file://`, because browsers restrict local JSON requests made with `fetch()`.

Do not repeat the header, institutional footer, course name or technical Moodle details inside the examples: the plugin already provides this information in the container hosting the activity.

## Prompts for recreating the examples

All entries in the category JSON files have a required `prompt` field. For games, keep the same text in both `games/examples.json` and `game-<type>/examples.json`, even when a directory contains multiple examples.

The prompt preserves the **mechanics of the example**, not its subject: in the first response, ChatGPT or Claude must ask the teacher **"What type of content would you like to cover in this activity?"** and wait for the answer before generating HTML, CSS or JavaScript or saving any material. It then adapts the instructional elements to the selected topic, asks only for the necessary details and provides self-contained activity HTML, without menus or an institutional footer. The teacher can copy and paste the HTML into the manager without an MCP connection, or use the authoring APIs that are actually available.

In the gallery, **View prompt** displays the text before copying it. The prompt is treated as text and is never executed on the page.

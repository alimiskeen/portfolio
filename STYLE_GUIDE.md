# Portfolio style guide

For any agent or person changing how this site looks or reads. Values were taken from the code and measured in the browser in December 2026.

**How to use it**

- Follow sections 1 to 9 for new work. Section 10 lists things the site does today that you should not copy.
- If the code and this guide disagree, tell the user. Do not restyle existing pages to match the guide unless asked.
- There are no design tokens or global CSS variables. Use the literal values below in each component's scoped `<style>`.
- If you change a value on purpose, update this guide in the same change.

## 1. Character

An engineer's notebook: warm cream paper, black monospace type, real photos of real builds. Plain and friendly, with few decorations.

- The cream background and Kode Mono do most of the work. Let them.
- Strong color belongs to engineering categories (section 3) and photos, not to decoration.
- No gradients, dark panels, icon sets, stock illustrations or extra fonts.

## 2. Colors

| Role             | Value                   | Contrast on cream | Use                                                                                                                                                           |
| ---------------- | ----------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page background  | `#fff8e8`               | -                 | Set once on `body` in `+layout.svelte`. Do not give pages their own.                                                                                          |
| Text             | `black`                 | 19.8              | Headings and body.                                                                                                                                            |
| Nav link         | `#414d38` (moss)        | 8.5               | Nav links, the large buttons on Home, hovered signs on Contact, and the rover's body, flag and slider. Also the choice if a new element needs a quiet accent. |
| Current nav link | `#5f6840` (light moss)  | 5.6               | Only the active nav link.                                                                                                                                     |
| Text link        | `rgb(114, 4, 4)`        | 11.4              | Links inside content, underlined.                                                                                                                             |
| Card glow        | `#b3a27b` (sand)        | 2.4               | Card hover shadow only. Too faint for text or borders that carry meaning.                                                                                     |
| Label strip      | `white`                 | -                 | Behind text placed on a photo, with black text.                                                                                                               |
| Document panel   | `#f1f1f1`               | -                 | Behind the embedded resume PDF only.                                                                                                                          |
| Button hover     | `#000` with `#fff` text | -                 | Outline button hover.                                                                                                                                         |

Text needs at least 4.5:1 contrast, or 3:1 if it is 24px and up, or bold and 18.7px and up.

## 3. Category colors

The only source is `colorCodes` in `src/lib/TagColors.js`. Import it. Never copy these values into a component.

| Key   | Category                  | `mainColor`         | `secondaryColor` |
| ----- | ------------------------- | ------------------- | ---------------- |
| `ME`  | Mechanical Engineering    | `gray`              | `white`          |
| `ID`  | Industrial Design         | `blue`              | `white`          |
| `CS`  | Computer Science          | `green`             | `white`          |
| `EE`  | Electrical Engineering    | `rgb(224, 205, 28)` | `black`          |
| `GD`  | Graphic Design            | `purple`            | `white`          |
| `MFE` | Manufacturing Engineering | `red`               | `white`          |
| `AI`  | AI Integration            | `#549ff0`           | `black`          |
| `BLZ` | 🚀 Blitz Design           | `rgb(0, 255, 0)`    | `black`          |

- `mainColor` is a fill or a border. `secondaryColor` is the text on that fill.
- Never use `mainColor` as text on cream. Yellow is 1.5:1 and lime is 1.3:1.
- White on gray (3.9:1) and white on red (4.0:1) pass only at the large sizes listed in section 2.
- Always show the name or key with the color. Color alone must not carry the meaning.
- A new category needs a `name`, `mainColor` and `secondaryColor`. It then appears in the work page filter by itself.

## 4. Type

One family everywhere: `'Kode Mono', monospace`, served from `src/lib/fonts` by `+layout.svelte` with weights 400 to 700. The file has basic Latin letters only. Until it arrives, `Kode Mono Fallback` (Courier New at the same size) keeps the page from jumping. It is inherited, so do not set `font-family`. Buttons need `font: inherit`.

| Element           | Size                                                          | Weight | Notes                                                                 |
| ----------------- | ------------------------------------------------------------- | ------ | --------------------------------------------------------------------- |
| Page title (`h1`) | `clamp(2.5rem, 6vw, 4rem)`, `line-height: 1`                  | 700    | Use for new pages. Reaches the 64px used on Work.                     |
| Project title     | `min(3em, 12vw)` (48px)                                       | 700    | Rendered by `work/[project]/+page.svelte`.                            |
| Home title        | `min(8vw, 6rem)`, `12vw` on phones                            | 700    | Home only. `line-height: 1.1`. Two lines on desktop, three on phones. |
| Section (`h2`)    | browser default (24px)                                        | 700    |                                                                       |
| Small head (`h3`) | browser default (18.7px)                                      | 700    |                                                                       |
| Lead paragraph    | `1.2em`                                                       | 400    | One per page, at the top of a project write-up.                       |
| Body              | 16px                                                          | 400    | Use `line-height: 1.6` for anything longer than two lines.            |
| Eyebrow           | `0.8rem`, uppercase, `letter-spacing: 0.14em`, `opacity: 0.7` | 400    | Small label above a page title. See Resume.                           |

Monospace runs wide. Keep headings short and check long project titles at 320px.

## 5. Layout and spacing

- Page container: `width: min(100% - 2rem, 70rem); margin: 0 auto; padding: clamp(2rem, 6vw, 5rem) 0;` (see Resume).
- Reading column: `width: min(100% - 2rem, 45rem)` for long text.
- Titles and short pages are centered. Paragraphs longer than two lines are left-aligned.
- Spacing steps: `0.5rem`, `1rem`, `1.5rem`, `2rem`, `4rem`, `5rem`. Use `2em` around figures and cards, `4rem` or more between page sections.
- If an element has `width: 100%` and padding, add `box-sizing: border-box`. There is no global reset, and missing this has caused sideways scrolling on phones before.
- Breakpoint: `@media (max-width: 40rem)`. Prefer `min()`, `clamp()` and flex wrapping to adding breakpoints.
- Every page must fit 320px wide without sideways scrolling.

## 6. Components

Reuse these. Do not build a second version.

| Component      | File                                                        | Look                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav            | `src/routes/+layout.svelte`                                 | Sticky, 5px backdrop blur, name on the right. `[ ]` brackets appear on hover and keyboard focus. On phones (`40rem` and under, or a phone on its side) the links move into a side menu, opened by an outline Menu button. It is a native `<dialog>`, which handles focus and Escape. To add a page, add to the `links` array, which fills both, and to `src/routes/sitemap.xml/+server.js`.               |
| Footer         | `src/routes/+layout.svelte`                                 | On every page, so pages should not add their own. `1px` black line on top, name on the left, LinkedIn text link on the right. Stays at the bottom of the window on short pages.                                                                                                                                                                                                                           |
| Project card   | `src/routes/work/ProjectCard.svelte`                        | 320x240 photo, radius `1em`, white title strip on top, tags bottom right. Titles are cut at 52 characters.                                                                                                                                                                                                                                                                                                |
| Card tag       | `src/routes/work/Tags.svelte`                               | Category key, 24px, filled tab with rounded top corners.                                                                                                                                                                                                                                                                                                                                                  |
| Filter button  | `src/routes/work/CategorySelector.svelte`                   | Pill, 2px category border, black text. Fills with the category color on hover and when selected.                                                                                                                                                                                                                                                                                                          |
| Project tag    | `src/routes/work/[project]/LargeTags.svelte`                | Full category name in a filled pill.                                                                                                                                                                                                                                                                                                                                                                      |
| Outline button | `.download-link` in `src/routes/resume/+page.svelte`        | Pill (`999px`), `1px solid currentColor`, weight 600, padding `0.75rem 1rem`, inverts to black on hover. Copy this style for any new call to action. Home has larger ones for the work and resume pages: half the container, `2px` border, moss instead of black.                                                                                                                                         |
| Rover          | `src/lib/RoverScene.svelte`, geometry in `src/lib/rover.js` | Black line drawing with cream cut-outs and moss parts, on hatched ground. Home (`src/routes/Rover.svelte`) lets visitors drag it or use a slider. On Contact it drives to the sign you point at. Run `npm test` after changing the geometry.                                                                                                                                                              |
| Signpost       | `src/routes/contact/+page.svelte`                           | Contact only. Cream board, `3px` black border, radius `10px`, on an `8px` black post. Fills with moss on hover and focus. On phones the signs stack on one post.                                                                                                                                                                                                                                          |
| Video          | `src/lib/YouTube.svelte`                                    | A still from the video with a white "Play video" pill, black on hover. The player loads only after a click. Use `<YouTube id="..." title="..." />`, never a plain `<iframe>`. A short clip of your own goes in `static/` as a `<video>` with `controls`, `playsinline`, `preload="none"`, `muted` (unless it has speech, which needs captions) and a still as `poster`, so it downloads only when played. |
| Missing page   | `src/routes/+error.svelte`                                  | Shown for wrong addresses, with an outline button to the work page.                                                                                                                                                                                                                                                                                                                                       |
| Write-up       | `.writeup` in `src/routes/work/[project]/+page.svelte`      | Reading column for project pages. Styles `.summary`, `a`, `figure`, `figcaption`, `img`, `iframe`, `video`, `.gallery` and `figure.narrow` (20rem wide and centered, for phone screenshots) (side-by-side figures). Each page ends with a link to the next project in `projectDatabase.js`.                                                                                                               |

Corner radius: `10px` for photos, `1em` for cards, `999px` for pills and buttons.

Shadows: the sand glow on card hover, and `0 1rem 3rem rgb(0 0 0 / 12%)` under an embedded document. Nothing else has a shadow.

## 7. Motion and states

- The only movement is a hovered card rising `0.5em` over `0.2s`, the phone menu sliding in over `0.2s`, the rover driving in once when Home or Contact opens, and the rover driving to a sign on Contact. Keep new motion as small as the card, and turn it off under `@media (prefers-reduced-motion: reduce)`.
- Anything that changes on `:hover` needs the same change on `:focus-visible`.
- Never remove the browser's focus outline.
- Use `<a>` to go somewhere and `<button type="button">` to do something. Toggles also need `aria-pressed`.

## 8. Images

- Use real photos, CAD renders or screenshots of the actual work.
- Project images go in `static/` and are referenced from the root, such as `/syringe.jpg`. Images used by the layout itself are imported from `$lib`.
- Aim for 1500px or less on the long side and under 500 KB.
- Check every photo for GPS data before adding it. Files in `static/` are public.
- Card photos should be 4:3 or taller, with the subject in the upper part. Taller photos lose their bottom edge, and wider ones are squashed to fit.
- In a write-up: full column width, radius `10px`, `loading="lazy"`, with a `<figcaption>`.
- Alt text says what is shown, without the words "image", "photo" or "picture" (ESLint rejects them). Use `alt=""` when nearby text already names it.

## 9. Voice

- First person, friendly and direct: "Reach out!", "Contact me!".
- One exclamation mark at most in a heading, none in body text.
- Name the material, the tool, the number. Avoid words like "innovative" or "passionate".
- Never invent facts, figures or roles. Ask the user.
- Use sentence case for new headings. Nav labels are one or two words.
- Browser tab titles also show in search results: my full name plus the subject, 60 characters at most. Projects use `<title> | Ali Almiskeen`. If that is too long or vague, add a short `tabTitle` in `projectDatabase.js`.
- Put `src/lib/Meta.svelte` on every page. It writes the tab title, the search description, the canonical link (the one address search engines should list) and the tags LinkedIn reads for its preview card.
- `shareTitle` is the headline on LinkedIn, with my full name. Leave it out if the tab title works there too.
- Share pictures are 1200x627 JPGs in `static/share/`: cream background, title on the left, whole photo on the right, my name at the bottom. Pages without their own use the rover one. A project without a `share` uses its `picture`, which LinkedIn may crop.
- Every page also needs its own search description: 120 to 155 characters saying what is on the page. Projects keep theirs in `projectDatabase.js`.

## 10. Do not copy

Known inconsistencies in the current site. Leave them unless asked, and do not spread them.

| Where          | Issue                                                              | Use instead                             |
| -------------- | ------------------------------------------------------------------ | --------------------------------------- |
| Project header | `80%` width                                                        | Container in section 5                  |
| Project card   | Photos wider than 4:3 are squashed (`Designs-12.jpg` is the worst) | `height: 100%` with `object-fit: cover` |
| Nav            | No background color, so links are hard to read over photos         | Check nav contrast when scrolling       |
| Filter button  | Selected gray and red use white 16px text, just under 4.5:1        | Section 2 contrast rule                 |
| Work           | A filter with no matches shows a blank area                        | Always write an empty state             |

## 11. Code rules that affect style

- Svelte 4 syntax: `export let`, `on:click`, `<slot />`. No runes.
- Styles live in the component's scoped `<style>`. `:global` is used only for `body` in `+layout.svelte` and for project write-ups in `work/[project]/+page.svelte`.
- Project write-ups in `src/lib/projects` have no `<style>` of their own. Change their look in `work/[project]/+page.svelte`, and every project follows.
- No CSS framework, icon package or component library.
- Tabs, single quotes, 100 columns. Prettier handles it.

Starting point for a new page:

```svelte
<script>
	import Meta from '$lib/Meta.svelte';
</script>

<Meta title="Ali Almiskeen's Page" description="What is on this page." />

<main>
	<h1>Page title</h1>
	<p>Text</p>
</main>

<style>
	main {
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
		padding: clamp(2rem, 6vw, 5rem) 0;
	}
	h1 {
		margin: 0 0 1.5rem;
		font-size: clamp(2.5rem, 6vw, 4rem);
		line-height: 1;
	}
	p {
		max-width: 45rem;
		line-height: 1.6;
	}
</style>
```

For a project page, use the template in `.claude/skills/project-writeup/SKILL.md`.

## 12. Before you finish

1. `npm run lint`, `npm run check` and `npm run build` pass.
2. Open the page from `npm run preview`, because a build can succeed and still fail when opened.
3. No sideways scrolling at 320px and 375px, and it looks right at 1280px.
4. Tab through it: everything clickable is reachable and visibly focused.
5. Text meets the contrast rule in section 2.
6. The page uses `Meta` with its own title and description, and has one `h1` and useful alt text.

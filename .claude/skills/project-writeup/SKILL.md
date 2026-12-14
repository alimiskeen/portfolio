---
name: project-writeup
description: Interview the user about one portfolio project and write its page in src/lib/projects.
argument-hint: '[project key, e.g. carbon]'
disable-model-invocation: true
---

# Project write-up

Write the page for one project: `$ARGUMENTS`

## 1. Pick the project

Projects are keyed in `src/lib/projects/projectDatabase.js`. Match the argument to a key.

- No argument: list the projects whose page still says "Not yet populated!" and ask which one.
- No matching key: ask whether this is a new project before adding anything.
- Page already has real content: show what is there and ask what to change. Do not overwrite it.

Read the entry, its `.svelte` file, and look at its `picture` in `static/`.

## 2. Interview

Ask in chat, in one message, and skip whatever the user already told you:

1. What problem was it solving, and for whom (class, club, job, personal)?
2. What was your part, and who else worked on it?
3. What were the key design decisions, and what did you try that failed?
4. Which tools, materials and processes did you use?
5. How did it turn out? Any measurements, tests or awards?
6. Which photos, CAD renders or links should be on the page? Anything that can't be public?

Ask one round of follow-ups if an answer is too vague to write from.

**Use only facts the user gave you or that are in the repo.** Never invent or estimate numbers, dates, results, tools or roles, and do not infer them from photos. If something is missing, leave that part out and say so at the end.

## 3. Write the page

Replace the placeholder in the project's `.svelte` file, using this layout. Drop any section with no material.

```svelte
<article>
	<p class="summary">One or two sentences: what it is, your role, the result.</p>

	<h2>The problem</h2>
	<p>Text</p>

	<h2>My role</h2>
	<p>Text</p>

	<h2>Process</h2>
	<p>Text</p>
	<figure>
		<img src="/photo.jpg" alt="Description of what is shown" loading="lazy" />
		<figcaption>Caption</figcaption>
	</figure>

	<h2>Result</h2>
	<p>Text</p>
</article>
```

- No `<style>` block: `src/routes/work/[project]/+page.svelte` styles every write-up, including `.summary`, figures, videos (`<YouTube id="..." title="..." />` from `$lib/YouTube.svelte`) and `<div class="gallery">` for side-by-side figures.
- No `<h1>`, page title or tags: `src/routes/work/[project]/+page.svelte` already renders them.
- Svelte 4 syntax only, no runes.
- First person, plain and specific, about 200 to 400 words. Credit teammates for their work.
- Images live in `static/` and are referenced from the root (`/photo.jpg`). Only reference files that exist; if the user names a photo that isn't there, ask them to add it. Flag any over 500 KB.
- Write alt text that describes what is shown, after looking at the image. Leave out the words "image", "photo" and "picture": ESLint rejects them.

## 4. Check the database entry

Confirm `title`, `description`, `tags` and `picture` still fit what the user said. Tags must be keys of `colorCodes` in `src/lib/TagColors.js`. Suggest changes to an existing entry and wait for a yes before making them.

`tabTitle` is the short title for search results. Add one if `title` plus " | Ali Almiskeen" is over 60 characters or does not say what the project is.

`share` is the 1200x627 picture LinkedIn shows, in `static/share/`. Leave it out if there is none, and `picture` is used.

`description` is the text search engines and LinkedIn show: 120 to 155 characters, only facts from the page, different from every other project.

For a new project, add the import and an entry whose `url` equals its key.

## 5. Verify

Run these on the files you changed, and fix what they report:

```bash
npx prettier --write --end-of-line auto <files>
npx eslint <files>
npm run check
```

Then open `/work/<key>` in the browser if one is available and check the text and images load.

Finish with the draft's open gaps and any claim the user should double-check. Do not commit unless asked.

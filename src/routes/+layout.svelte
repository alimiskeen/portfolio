<script>
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import font from '$lib/fonts/kode-mono.woff2';

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/work', label: 'Work' },
		{ href: '/resume', label: 'Resume' },
		{ href: '/certificates', label: 'Certificates' },
		{ href: '/contact', label: 'Contact me!' }
	];

	/** @param {string} href @param {string} path */
	const isCurrent = (href, path) => path === href || path.startsWith(href + '/');

	/** @type {HTMLDialogElement} */
	let menu;
	afterNavigate(() => menu.close());
</script>

<nav class="bar" aria-label="Main">
	{#each links as { href, label }}
		{@const current = isCurrent(href, $page.url.pathname)}
		<a {href} class="navlink" class:current aria-current={current ? 'page' : undefined}>
			<span class="bracket">[</span>
			{label}
			<span class="bracket">]</span>
		</a>
	{/each}

	<span class="name">Ali A. Almiskeen</span>
	<button type="button" aria-haspopup="dialog" on:click={() => menu.showModal()}>Menu</button>
</nav>

<!-- Phones only. A tap outside the panel lands on the dialog itself; Escape and Close do the same. -->
<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
<dialog bind:this={menu} aria-label="Menu" on:click|self={() => menu.close()}>
	<div class="panel">
		<button type="button" on:click={() => menu.close()}>Close</button>
		<nav aria-label="Main">
			{#each links as { href, label }}
				{@const current = isCurrent(href, $page.url.pathname)}
				<a {href} class="navlink" class:current aria-current={current ? 'page' : undefined}>
					<span class="bracket">[</span>
					{label}
					<span class="bracket">]</span>
				</a>
			{/each}
		</nav>
	</div>
</dialog>

<slot />

<footer>
	<span>Ali A. Almiskeen</span>
	<a href="https://www.linkedin.com/in/alialmiskeen" rel="me">LinkedIn</a>
</footer>

<svelte:head>
	<link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
</svelte:head>

<style>
	/* Basic Latin only. Accented Eastern European letters and the like would need another file. */
	@font-face {
		font-family: 'Kode Mono';
		font-weight: 400 700;
		font-display: swap;
		src: url('$lib/fonts/kode-mono.woff2') format('woff2');
	}

	/* Shown until Kode Mono arrives. Same letter width and line height, so the page does not jump. */
	@font-face {
		font-family: 'Kode Mono Fallback';
		src: local('Courier New'), local('Liberation Mono'), local('Droid Sans Mono'), local('Menlo');
		ascent-override: 98%;
		descent-override: 30%;
		line-gap-override: 0%;
	}

	:global(body) {
		background-color: #fff8e8;
		margin: 0;
		min-height: 100dvh;
		font-family: 'Kode Mono', 'Kode Mono Fallback', monospace;
		overflow-x: hidden;
	}

	:global(body:has(dialog[open])) {
		overflow: hidden;
	}

	.bar {
		backdrop-filter: blur(5px);
		box-sizing: border-box;
		width: 100%;
		padding: 1em 1rem;
		position: sticky;
		top: 0;
		z-index: 10;
	}

	.name {
		float: right;
		margin-right: 2em;
		user-select: none;
	}

	.navlink,
	.navlink:visited {
		color: #414d38;
		margin-left: 0.8em;
		display: inline-block;
		text-decoration: none;
	}

	.navlink.current {
		color: #5f6840;
	}

	.navlink:hover {
		color: #414d38;
	}

	.bracket {
		visibility: hidden;
	}

	.navlink:hover .bracket,
	.navlink:focus-visible .bracket,
	dialog .current .bracket {
		visibility: visible;
	}

	button {
		padding: 0.75rem 1rem;
		border: 1px solid currentColor;
		border-radius: 999px;
		background: none;
		color: black;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	button:hover,
	button:focus-visible {
		background: #000;
		color: #fff;
	}

	.bar button {
		display: none;
	}

	dialog {
		box-sizing: border-box;
		width: min(80vw, 20rem);
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0 0 0 auto;
		padding: 0;
		border: 0;
		border-left: 1px solid black;
		background: #fff8e8;
		animation: slide-in 0.2s ease-out;
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 40%);
	}

	.panel {
		box-sizing: border-box;
		min-height: 100%;
		padding: 0.5rem 1rem 2rem;
	}

	.panel button {
		display: block;
		margin: 0 0 1rem auto;
	}

	.panel .navlink {
		display: block;
		margin: 0;
		padding: 0.75rem 0;
		font-size: 1.2em;
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 2rem;
		width: min(100% - 2rem, 70rem);
		margin: 4rem auto 0;
		padding: 0.5rem 0;
		border-top: 1px solid black;
		/* Sits at the bottom of the window when a page is short */
		position: sticky;
		top: 100dvh;
	}

	footer a {
		padding: 0.75rem 0;
		color: rgb(114, 4, 4);
	}

	@keyframes slide-in {
		from {
			transform: translateX(100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		dialog {
			animation: none;
		}
	}

	/* Phones, upright or on their side */
	@media (max-width: 40rem), (pointer: coarse) and (max-height: 30rem) {
		.bar {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0.5rem 1rem;
			background: #fff8e8;
		}

		.bar .navlink {
			display: none;
		}

		.bar button {
			display: block;
		}

		.name {
			margin: 0;
		}
	}
</style>

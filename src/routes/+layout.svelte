<script>
	import { page } from '$app/stores';

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/work', label: 'Work' },
		{ href: '/resume', label: 'Resume' },
		{ href: '/certificates', label: 'Certificates' },
		{ href: '/contact', label: 'Contact me!' }
	];
</script>

<nav>
	{#each links as { href, label }}
		<a
			{href}
			class="navlink"
			class:current={$page.url.pathname === href || $page.url.pathname.startsWith(href + '/')}
		>
			<span class="bracket">[</span>
			{label}
			<span class="bracket">]</span>
		</a>
	{/each}

	<span class="name">Ali A. Almiskeen</span>
</nav>

<slot />

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Kode+Mono:wght@400..700&display=swap"
		rel="stylesheet"
	/>
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
</svelte:head>

<style>
	:global(body) {
		background-color: #fff8e8;
		margin: 0;
		font-family: 'Kode Mono', monospace;
		overflow-x: hidden;
	}

	nav {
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
	.navlink:focus-visible .bracket {
		visibility: visible;
	}
</style>

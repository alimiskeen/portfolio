<script>
	import { page } from '$app/stores';

	$: missing = $page.status === 404;
	$: heading = missing ? 'This page doesn’t exist' : 'Something went wrong';
</script>

<svelte:head>
	<title>{heading} | Ali Almiskeen</title>
</svelte:head>

<main>
	<h1>{heading}</h1>
	<p>
		{missing
			? 'The address may be mistyped, or the page may have moved.'
			: 'Reload the page to try again.'} You can also start from my projects.
	</p>
	<a href="/work">See my work</a>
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
		margin: 0 0 2rem;
		line-height: 1.6;
	}

	a {
		display: inline-block;
		padding: 0.75rem 1rem;
		border: 1px solid currentColor;
		border-radius: 999px;
		color: inherit;
		font-weight: 600;
		text-decoration: none;
	}

	a:hover,
	a:focus-visible {
		background: #000;
		color: #fff;
	}
</style>

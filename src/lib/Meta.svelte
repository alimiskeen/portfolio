<script>
	import { page } from '$app/stores';
	import { SITE } from '$lib/site.js';

	/** @type {string} */
	export let title;
	/** @type {string} */
	export let description;
	/** The headline LinkedIn shows, when it should differ from the title. */
	export let shareTitle = title;
	/** Path in static/, ideally 1200x627. */
	export let image = '/share/home.jpg';

	// /index.html also loads, and some hosts ignore capitals, so point those copies at the real page
	$: url = SITE + $page.url.pathname.toLowerCase().replace(/index\.html$/, '');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={SITE + image} />
</svelte:head>

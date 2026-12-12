<script>
	import { page } from '$app/stores';

	/** @type {string} */
	export let title;
	/** @type {string} */
	export let description;
	/** The headline LinkedIn shows, where "Ali's" alone would not say who Ali is. */
	export let shareTitle = title;
	/** Path in static/, ideally 1200x627. */
	export let image = '/share/home.jpg';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={$page.url.origin + $page.url.pathname} />
	<meta property="og:image" content={$page.url.origin + image} />
</svelte:head>

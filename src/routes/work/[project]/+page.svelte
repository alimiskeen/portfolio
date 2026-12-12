<script>
	import Meta from '$lib/Meta.svelte';
	import LargeTags from './LargeTags.svelte';
	export let data;
</script>

<Meta
	title="{data.tabTitle ?? data.title} | Ali Almiskeen"
	shareTitle="{data.title} | Ali Almiskeen"
	description={data.description}
	image={data.share ?? data.picture}
/>

<div class="header">
	<h1>{data.title}</h1>
	<h3>
		this project utilizes
		{#each data.tags as tag}
			<LargeTags {tag} />
		{/each}
	</h3>
</div>

<hr />

<div class="writeup">
	<svelte:component this={data.page} />
</div>

<style>
	.header {
		width: 80%;
		margin: 5em auto;
		text-align: center;
	}
	.header h1 {
		font-size: min(3em, 12vw);
	}

	/* :global because the write-ups in src/lib/projects are separate components */
	.writeup :global(article) {
		width: min(100% - 2rem, 45rem);
		margin: 2em auto 5em;
		line-height: 1.6;
	}
	.writeup :global(.summary) {
		font-size: 1.2em;
	}
	.writeup :global(a) {
		color: rgb(114, 4, 4);
	}
	.writeup :global(figure) {
		margin: 2em 0;
	}
	.writeup :global(img),
	.writeup :global(iframe) {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 10px;
	}
	.writeup :global(iframe) {
		aspect-ratio: 16 / 9;
		border: 0;
	}
	.writeup :global(figcaption) {
		margin-top: 0.5rem;
	}
	.writeup :global(.gallery) {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		gap: 2rem 1rem;
		margin: 2em 0;
	}
	.writeup :global(.gallery figure) {
		margin: 0;
	}
</style>

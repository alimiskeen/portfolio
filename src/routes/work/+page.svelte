<script>
	// @ts-nocheck

	import ProjectCard from './ProjectCard.svelte';
	import CategorySelector from './CategorySelector.svelte';
	import { colorCodes } from '$lib/TagColors.js';
	import { projects } from '$lib/projects/projectDatabase.js';

	const categories = Object.keys(colorCodes);
	const projectTitles = Object.keys(projects);

	/**
	 * @type {string[]}
	 */
	let search = [];

	// adds a discipline to the search array to be used by each ProjectCard if the CategorySelector is clicked
	function searchAdjustment(event) {
		if (event.detail.selected) {
			search = [...search, event.detail.category];
		} else {
			search = search.filter((e) => e !== event.detail.category);
		}
	}
</script>

<svelte:head>
	<title>Ali's Work</title>
	<meta
		name="description"
		content="Engineering and design projects by Ali Almiskeen, including a carbon fiber rover suspension, an aerial-aquatic drone and a perching hexacopter."
	/>
	<meta property="og:title" content="Ali Almiskeen's Projects" />
	<meta
		property="og:description"
		content="a page with some of Ali Almiskeen's projects and design work."
	/>
</svelte:head>

<h1 class="work-title">Work and Design</h1>

<div class="filter">
	<span>Specify a discipline: </span>
	{#each categories as category}
		<CategorySelector {category} on:selected={searchAdjustment} />
	{/each}
</div>

{#key search}
	<div class="container">
		{#each projectTitles as project}
			<ProjectCard {search} {...projects[project]} />
		{/each}
	</div>
{/key}

<style>
	.work-title {
		text-align: center;
		font-size: 4em;
	}
	.container {
		margin-top: 2em;
		text-align: center;
		justify-content: center;
		align-items: center;
		display: flex;
		flex-wrap: wrap;
		margin: auto;
		width: 90%;
	}
	.filter {
		box-sizing: border-box;
		width: 100%;
		padding: 0 clamp(1rem, 8vw, 5rem);
		margin-bottom: 1rem;
	}
	span {
		user-select: none;
	}
</style>

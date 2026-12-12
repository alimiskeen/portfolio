<script>
	// @ts-nocheck

	import { createEventDispatcher } from 'svelte';
	import { colorCodes } from '$lib/TagColors.js';

	export let category = 'ME';
	export let selected = false;

	const dispatch = createEventDispatcher();
</script>

<button
	type="button"
	aria-pressed={selected}
	class="envelope"
	class:selected
	style="--main-color: {colorCodes[category].mainColor}; --secondary-color: {colorCodes[category]
		.secondaryColor}"
	on:click={() => {
		selected = !selected;
		dispatch('selected', { category: category, selected: selected });
	}}
>
	{colorCodes[category].name}
</button>

<style>
	.envelope {
		background: none;
		color: black;
		font: inherit;
		padding: 5px 10px;
		border: solid 2px var(--main-color);
		border-radius: 20px;
		margin: 10px;
		user-select: none;
	}
	.envelope:hover {
		background-color: var(--main-color);
		border-color: var(--main-color);
		color: var(--secondary-color);
		cursor: pointer;
	}
	.selected {
		background-color: var(--main-color);
		border-color: var(--main-color);
		color: var(--secondary-color);
		cursor: pointer;
	}
	.selected:hover {
		border-color: var(--secondary-color);
		color: var(--secondary-color);
	}
</style>

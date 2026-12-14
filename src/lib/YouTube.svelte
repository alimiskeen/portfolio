<script>
	/** @type {string} The part of the video's address after `v=` */
	export let id;
	/** @type {string} */
	export let title;

	let playing = false;

	/** @param {HTMLElement} node */
	const focus = (node) => node.focus();
</script>

<!-- YouTube's player is over 1 MB, so it loads only when someone wants to watch -->
{#if playing}
	<iframe
		use:focus
		src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1"
		{title}
		allow="autoplay; encrypted-media; picture-in-picture"
		allowfullscreen
	></iframe>
{:else}
	<button type="button" aria-label="Play video: {title}" on:click={() => (playing = true)}>
		<img loading="lazy" src="https://i.ytimg.com/vi/{id}/hqdefault.jpg" alt="" />
		<span>Play video</span>
	</button>
{/if}

<style>
	button {
		display: block;
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 9;
		padding: 0;
		border: 0;
		border-radius: 10px;
		background: black;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	button img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	span {
		position: absolute;
		bottom: 1rem;
		left: 1rem;
		padding: 0.75rem 1rem;
		border-radius: 999px;
		background: white;
		color: black;
	}

	button:hover span,
	button:focus-visible span {
		background: black;
		color: white;
	}
</style>

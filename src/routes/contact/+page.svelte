<script>
	import Meta from '$lib/Meta.svelte';
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { tweened } from 'svelte/motion';
	import RoverScene from '$lib/RoverScene.svelte';

	const signs = [
		{ href: 'tel:+12819177507', label: 'Call me', detail: '(281) 917-7507' },
		{
			href: 'mailto:ali.almiskeen@outlook.com',
			label: 'Email me',
			detail: 'ali.almiskeen@outlook.com'
		},
		{ href: '/resume', label: 'Read my resume', detail: 'Open the PDF' }
	];

	// Drawing size in wheel radii. The sides are cropped to fit the screen.
	const WIDTH = 160;
	const HEIGHT = 11.5;
	const LEFT = -20;

	/** @type {HTMLElement} */
	let scene;
	/** @type {HTMLElement[]} */
	const boards = [];
	let here = 0;
	let calm = false;
	const position = tweened(LEFT, { duration: 0, easing: cubicOut });

	/**
	 * Where the rear wheel goes to park the rover under a sign
	 * @param {number} i
	 */
	function spot(i) {
		const board = boards[i].getBoundingClientRect();
		const unit = scene.clientHeight / HEIGHT;
		const fromCenter = (board.left + board.width / 2 - scene.clientWidth / 2) / unit;
		return LEFT + WIDTH / 2 + fromCenter - 6;
	}

	/** @param {number} i */
	function visit(i, duration = 1400) {
		here = i;
		position.set(spot(i), { duration: calm ? 0 : duration });
	}

	onMount(() => {
		calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		position.set(spot(0) - 16, { duration: 0 });
		visit(0, 2400);
	});
</script>

<Meta
	title="Contact Ali Almiskeen | Mechanical Engineer"
	shareTitle="Contact Ali Almiskeen"
	description="Contact Ali Almiskeen, a mechanical engineer and designer. Call, email or read my resume. Ask me about a project, a part or a job."
/>

<svelte:window on:resize={() => visit(here, 0)} />

<main>
	<header>
		<h1>Reach out!</h1>
		<p>Questions about a project, a part or a job? Pick a sign.</p>
	</header>

	<div class="road">
		<ul>
			{#each signs as { href, label, detail }, i}
				<li>
					<a {href} bind:this={boards[i]} on:mouseenter={() => visit(i)} on:focus={() => visit(i)}>
						<strong>{label}</strong>
						{detail}
					</a>
				</li>
			{/each}
		</ul>
		<div class="scene" aria-hidden="true" bind:this={scene}>
			<RoverScene x={$position} left={LEFT} width={WIDTH} height={HEIGHT} />
		</div>
	</div>
</main>

<style>
	header,
	ul {
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
	}

	header {
		padding-top: clamp(1rem, 3vw, 2.5rem);
	}

	h1 {
		margin: 0 0 1.5rem;
		font-size: clamp(2.5rem, 6vw, 4rem);
		line-height: 1;
	}

	p {
		max-width: 45rem;
		margin: 0;
		font-size: 1.2em;
		line-height: 1.6;
	}

	.road {
		position: relative;
		margin-top: clamp(1.5rem, 4vw, 3rem);
		overflow: hidden;
	}

	ul {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
		height: 28rem;
		padding: 0;
		list-style: none;
	}

	li {
		position: relative;
	}

	/* The post. The ground is drawn over its lower end. */
	li::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 1rem;
		left: calc(50% - 4px);
		width: 8px;
		background: black;
	}

	a {
		position: relative;
		display: block;
		padding: 1rem;
		border: 3px solid black;
		border-radius: 10px;
		background: #fff8e8;
		color: black;
		line-height: 1.6;
		text-align: center;
		text-decoration: none;
	}

	a:hover,
	a:focus-visible {
		background: #414d38;
		color: #fff;
	}

	strong {
		display: block;
		font-size: 1.5rem;
		line-height: 1.3;
	}

	.scene {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 18.5rem;
		pointer-events: none;
	}

	/* On phones the signs share one post */
	@media (max-width: 48rem) {
		ul {
			display: flex;
			flex-direction: column;
			gap: 1rem;
			height: 34rem;
		}

		li::before {
			bottom: -34rem;
		}

		strong {
			font-size: 1.25rem;
		}

		.scene {
			height: 14rem;
		}
	}
</style>

<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { tweened } from 'svelte/motion';
	import RoverScene from '$lib/RoverScene.svelte';

	// Drawing size in wheel radii. The sides are cropped to fit the screen.
	const WIDTH = 60;
	const HEIGHT = 10.6;
	const REAR_WHEEL = 24;
	const END = 160;

	const position = tweened(0, { duration: 0 });
	onMount(() => {
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
			position.set(17, { duration: 3200, easing: cubicOut });
		}
	});

	$: x = 20 + $position;

	/** @type {{ from: number, position: number, unit: number } | null} */
	let drag = null;
	/** @param {PointerEvent & { currentTarget: HTMLElement }} event */
	function grab(event) {
		const unit = event.currentTarget.clientHeight / HEIGHT;
		drag = { from: event.clientX, position: $position, unit };
		event.currentTarget.setPointerCapture(event.pointerId);
	}
	/** @param {PointerEvent} event */
	function pull(event) {
		if (!drag) return;
		const next = drag.position + (event.clientX - drag.from) / drag.unit;
		$position = Math.max(0, Math.min(END, next));
	}
</script>

<div
	class="scene"
	role="presentation"
	on:pointerdown={grab}
	on:pointermove={pull}
	on:pointerup={() => (drag = null)}
	on:pointercancel={() => (drag = null)}
>
	<RoverScene {x} left={x - REAR_WHEEL} width={WIDTH} height={HEIGHT} />
</div>

<label>
	Drive
	<input type="range" min="0" max={END} step="0.05" bind:value={$position} />
</label>

<style>
	.scene {
		height: clamp(min(15rem, 64vw), 37vw, 29rem);
		margin-top: 0.5rem;
		overflow: hidden;
		cursor: grab;
		touch-action: pan-y;
		user-select: none;
	}

	.scene:active {
		cursor: grabbing;
	}

	label {
		display: flex;
		align-items: center;
		gap: 1rem;
		box-sizing: border-box;
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
	}

	input {
		flex: 1;
		max-width: 30rem;
		height: 2.75rem;
		margin: 0;
		accent-color: #414d38;
		cursor: pointer;
	}
</style>

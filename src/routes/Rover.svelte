<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { tweened } from 'svelte/motion';
	import { ground, pose } from '$lib/rover.js';

	// Drawing size in wheel radii. The sides are cropped to fit the screen.
	const WIDTH = 60;
	const HEIGHT = 10.6;
	const BELOW_GROUND = 1.3;
	const REAR_WHEEL = 24;
	const END = 160;

	const position = tweened(0, { duration: 0 });
	onMount(() => {
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
			position.set(17, { duration: 3200, easing: cubicOut });
		}
	});

	$: x = 20 + $position;
	$: rover = pose(x);
	$: left = x - REAR_WHEEL;
	$: land = outline(left);

	/** @param {number} from */
	function outline(from) {
		// Start on a whole step, so the line does not shimmer while it moves
		const start = Math.floor(from / 0.12);
		let line = '';
		let hatch = '';
		for (let i = start; i <= start + WIDTH / 0.12 + 1; i++) {
			const gx = i * 0.12;
			const gy = ground(gx);
			line += `${line ? 'L' : 'M'}${gx.toFixed(2)} ${gy.toFixed(3)}`;
			if (i % 5 === 0) hatch += `M${gx.toFixed(2)} ${gy.toFixed(3)}l-.42 -.42`;
		}
		return { line, hatch };
	}

	/** @type {(point: import('$lib/rover.js').Point, angle: number) => string} */
	const at = ([px, py], angle) => `translate(${px} ${py}) rotate(${(angle * 180) / Math.PI})`;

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
	<svg
		viewBox="0 0 {WIDTH} {HEIGHT}"
		preserveAspectRatio="xMidYMax slice"
		role="img"
		aria-label="Side view of a robot with a digging drum. Its linked arms tilt as it drives over rocks."
	>
		<g transform="translate({-left} {HEIGHT - BELOW_GROUND}) scale(1 -1)">
			<path d={land.hatch} class="hatch" />
			<path d={land.line} class="land" />

			<!-- The body hangs between both sides, so it tilts half as far as one rocker -->
			<g transform={at(rover.body, rover.rockerAngle / 2)}>
				<path d="M-2.2 .9V2.7" class="pole" />
				<path d="M-2.2 2.7h1.5l-.4-.42.4-.42h-1.5z" class="moss" />
				<path d="M1.4 .5 7.2 .1M1.2-.1 7.2 .1" class="arm" />
				<path d="M2.2 .42 4.6 .26" class="sleeve" />
				<g transform="translate(7.2 .1) rotate({-x * 14})">
					{#each [0, 120, 240] as turn}
						<path d="M-.5 1.55.9 2.1 1 1.2z" transform="rotate({turn})" />
					{/each}
					<circle r="1.6" />
					<circle r="1.42" class="paper" />
					<circle r=".28" />
					<circle cx=".8" r=".1" />
					<circle cx="-.8" r=".1" />
				</g>
				<rect x="-2.6" y="-.1" width="4.4" height="1" class="moss" />
				<rect x="-1.4" y=".9" width="1.7" height=".7" />
			</g>

			{#each rover.wheels as center}
				<g transform={at(center, -x)}>
					{#each [...Array(10).keys()] as i}
						<rect x="-.07" y=".78" width=".14" height=".3" transform="rotate({i * 36})" />
					{/each}
					<circle r=".88" />
					<circle r=".68" class="paper" />
					{#each [...Array(6).keys()] as i}
						<circle cy=".5" r=".15" transform="rotate({i * 60})" />
					{/each}
				</g>
			{/each}

			<g transform={at(rover.wheels[0], rover.bogieAngle)}>
				<path d="M0 0V1.25L1.85 2 3.7 1.25V0" class="link" />
			</g>
			<g transform={at(rover.pivot, rover.rockerAngle)}>
				<path d="M0 0 2.7 1.7 5.6-.35 6.3-.7V-2" class="link" />
				<circle r=".22" class="paper" />
				<circle cx="2.7" cy="1.7" r=".22" class="paper" />
			</g>
		</g>
	</svg>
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

	svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.land,
	.hatch,
	.pole,
	.arm,
	.sleeve,
	.link {
		fill: none;
		stroke: black;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.land {
		stroke-width: 0.08;
	}

	.hatch {
		stroke-width: 0.03;
	}

	.pole {
		stroke-width: 0.1;
	}

	.arm {
		stroke-width: 0.34;
	}

	.sleeve {
		stroke: #fff8e8;
		stroke-width: 0.2;
	}

	.link {
		stroke-width: 0.62;
	}

	.paper {
		fill: #fff8e8;
	}

	.moss {
		fill: #414d38;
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

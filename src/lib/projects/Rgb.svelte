<script>
	import YouTube from '$lib/YouTube.svelte';
</script>

<article>
	<p class="summary">
		A room ceiling covered in LED strips, where every light can be set to its own color. It can fill
		the room with one color or run moving patterns.
	</p>
	<figure>
		<YouTube
			id="1w7tmo9yU0o"
			title="Video of the LED ceiling changing colors and running patterns"
		/>
		<figcaption>The ceiling changing colors and running patterns.</figcaption>
	</figure>

	<h2>How it works</h2>
	<p>
		I used WS2812B strips, which let you control each LED separately, and a 5-volt, 100-amp power
		supply to run them all. A Raspberry Pi can drive the ceiling for custom effects.
	</p>
	<figure>
		<img
			src="/rgb-ceiling/strips.jpg"
			alt="Reels of glowing LED strips spread over a carpet, wired to a breadboard, a Raspberry Pi and a large power supply"
			width="1305"
			height="979"
			loading="lazy"
		/>
		<figcaption>The strips lit up on the floor, with the electronics in front.</figcaption>
	</figure>

	<h2>What it can do</h2>
	<p>
		The lights can be controlled from a switchboard or from a program on another computer. They can
		also react to events. For example, I can program them to play a certain pattern when a Super
		Chat (a paid message) comes in during a live stream.
	</p>
	<div class="gallery">
		<figure>
			<img
				src="/rgb-ceiling/bottle.jpg"
				alt="Water bottle that looks almost black in a room lit bright blue"
				width="990"
				height="844"
				loading="lazy"
			/>
			<figcaption>
				This orange bottle looks black in blue light. In purple light, you can see inside it.
			</figcaption>
		</figure>
		<figure>
			<video
				src="/rgb-ceiling/outside.mp4"
				poster="/rgb-ceiling/outside-poster.jpg"
				aria-label="Upstairs window glowing blue at dusk, zooming out to show the whole house"
				width="1080"
				height="1920"
				preload="none"
				muted
				controls
				playsinline
			></video>
			<figcaption>The ceiling seen from outside.</figcaption>
		</figure>
	</div>
</article>

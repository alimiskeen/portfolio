<script>
	import Meta from '$lib/Meta.svelte';
	import portrait from '$lib/portrait.jpg';
	import Rover from './Rover.svelte';

	const jobs = [
		{
			years: '2025 to 2026',
			company: 'LAM Research',
			role: 'Mechanical test engineer',
			result: 'Sourced and tested replacement temperature sensors, saving $277k.'
		},
		{
			years: '2024 to 2025',
			company: 'Consolidated Precision Products',
			role: 'Mechanical design engineer',
			result: 'Designed a locking fixture that standardized how casting cores are assembled.'
		},
		{
			years: '2023 to 2024',
			company: 'American Trailer Works',
			role: 'Mechanical engineer',
			result:
				'Built a tool that cut bill of materials lead time from 240 hours to 96 for a time-critical task.'
		},
		{
			years: '2023',
			company: 'Dometic Group',
			role: 'Mechanical design engineer',
			result: 'Drew and toleranced parts for plastic injection molding.'
		},
		{
			years: '2022',
			company: 'Collins Aerospace',
			role: 'Drafting engineer',
			result: 'Led a drafting team on flight-critical parts for the CH-53 helicopter.'
		}
	];
</script>

<Meta
	title="Ali Almiskeen | Mechanical Engineer and Designer"
	shareTitle="Ali Almiskeen, mechanical engineer and designer"
	description="I’m Ali Almiskeen, a mechanical engineer and designer. See the robots and drones I’ve worked on, my work history, and how to get in touch."
/>

<!-- Tells search engines who the site is about, and which profiles are mine -->
<svelte:head>
	<script type="application/ld+json">
		{
			"@context": "https://schema.org",
			"@type": "Person",
			"@id": "https://alimiskeen.com/#person",
			"name": "Ali Almiskeen",
			"alternateName": "Ali A. Almiskeen",
			"url": "https://alimiskeen.com/",
			"jobTitle": "Mechanical engineer and designer",
			"alumniOf": { "@type": "CollegeOrUniversity", "name": "University of Utah" },
			"sameAs": ["https://www.linkedin.com/in/alialmiskeen", "https://github.com/alimiskeen"]
		}
	</script>
</svelte:head>

<main>
	<header>
		<h1>Mechanical engineer and designer</h1>
		<p>
			I’m Ali. This linkage is from a lunar mining robot I worked on. Drive it over the rocks and
			watch the wheels stay down.
		</p>
	</header>
	<Rover />

	<section class="split">
		<div>
			<h2>The real one is carbon fiber</h2>
			<p>
				It’s called a rocker-bogie. The long arm is the rocker and the short one is the bogie. They
				pivot against each other, so when one wheel climbs, the others stay on the ground.
			</p>
			<p>
				I was mechanical lead of the Utah Student Robotics team, which placed 2nd nationally in
				NASA’s Lunabotics challenge.
			</p>
			<p><a href="/work/carbon">See how the arms were made</a></p>
		</div>
		<img
			src="/Designs-39.jpg"
			alt="Black carbon fiber arms carrying three paddle-tread wheels, on a tile floor"
			width="1077"
			height="750"
			loading="lazy"
		/>
	</section>

	<section>
		<a class="button large" href="/work">See my work</a>
	</section>

	<section>
		<h2>Where I’ve worked</h2>
		<ul>
			{#each jobs as { years, company, role, result }}
				<li>
					<span>{years}</span>
					<div><strong>{company}</strong><br />{role}</div>
					<p>{result}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section>
		<a class="button large" href="/resume">See my resume</a>
	</section>

	<section class="split about">
		<img
			src={portrait}
			alt="Ali smiling in a green sweatshirt, holding up an expo badge"
			width="645"
			height="967"
			loading="lazy"
		/>
		<div>
			<h2>Off the clock</h2>
			<p>
				I race go-karts, play VR games, travel, camp and take photographs. I studied mechanical
				engineering at the University of Utah, with a minor in computer science.
			</p>
			<p class="buttons">
				<a class="button" href="/contact">Contact me</a>
				<a class="button" href="/resume">Read my resume</a>
			</p>
		</div>
	</section>
</main>

<style>
	main {
		padding-bottom: 5rem;
		line-height: 1.6;
	}

	header,
	section {
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
	}

	header {
		padding-top: clamp(1rem, 4vw, 3rem);
	}

	section {
		padding-top: 5rem;
	}

	h1 {
		margin: 0 0 1.5rem;
		font-size: min(8vw, 6rem);
		line-height: 1.1;
	}

	h2 {
		margin: 0 0 1rem;
		line-height: 1.2;
	}

	header p {
		max-width: 45rem;
		margin: 0;
		font-size: 1.2em;
	}

	a {
		color: rgb(114, 4, 4);
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 10px;
	}

	.split {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem 4rem;
		align-items: center;
	}

	.about {
		grid-template-columns: 20rem 1fr;
	}

	.button {
		display: inline-block;
		padding: 0.75rem 1rem;
		border: 1px solid currentColor;
		border-radius: 999px;
		color: inherit;
		font-weight: 600;
		text-decoration: none;
	}

	.button:hover,
	.button:focus-visible {
		background: #000;
		color: #fff;
	}

	.large {
		display: block;
		box-sizing: border-box;
		width: 50%;
		min-width: max-content;
		margin: 0 auto;
		padding: clamp(0.75rem, 2vw, 1.25rem) 1rem;
		border-width: 2px;
		color: #414d38;
		font-size: clamp(1.25rem, 3vw, 2rem);
		line-height: 1.2;
		text-align: center;
	}

	.large:hover,
	.large:focus-visible {
		background: #414d38;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: 1.5rem;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: 9rem 1fr 1fr;
		gap: 0.5rem 2rem;
		padding: 1rem 0;
		border-top: 1px solid black;
	}

	li p {
		margin: 0;
	}

	@media (max-width: 40rem) {
		h1 {
			font-size: 12vw;
		}

		.split,
		li {
			grid-template-columns: 1fr;
		}
	}
</style>

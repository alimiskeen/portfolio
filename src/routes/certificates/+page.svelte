<script>
	import Meta from '$lib/Meta.svelte';
	const certificates = [
		{
			name: 'Design thinking',
			course: 'Design Thinking Crash Course: From Beginner to Practitioner',
			details: '1.5 hours, completed February 2024',
			file: '/udemy/design-thinking.jpg',
			id: 'UC-9ad951ad-0d5f-4dad-825f-cecee98af2d0'
		},
		{
			name: 'Web development',
			course: 'The Complete 2022 Web Development Bootcamp',
			details: '55 hours, completed January 2022',
			file: '/udemy/web-development.jpg',
			id: 'UC-e5437143-399b-4d25-94d7-d65c76777e17'
		},
		{
			name: 'Python programming',
			course: 'Learn Python Programming Masterclass',
			details: '61 hours, completed December 2020',
			file: '/udemy/python.jpg',
			id: 'UC-9fd805dd-1420-4bc0-bfd6-4d4deb007b5b'
		}
	];
</script>

<Meta
	title="Ali's Certificates"
	shareTitle="Ali Almiskeen's Certificates"
	description="Ali Almiskeen’s Udemy certificates in design thinking, web development and Python programming, each with a link to verify it."
/>

<main>
	<h1>Certificates</h1>
	<p>Online courses I have completed through Udemy.</p>

	<div class="certificates">
		{#each certificates as { name, course, details, file, id }}
			<section>
				<a href={file}>
					<img src={file} alt="{name} certificate, full size" width="1500" height="1116" />
				</a>
				<h2>{name}</h2>
				<p>{course}</p>
				<p>{details}</p>
				<p>
					<a href="https://ude.my/{id}" aria-label="Verify on Udemy: {name}">Verify on Udemy</a>
				</p>
			</section>
		{/each}
	</div>
</main>

<style>
	main {
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
		padding: clamp(2rem, 6vw, 5rem) 0;
	}

	h1 {
		margin: 0 0 1.5rem;
		font-size: clamp(2rem, 6vw, 4rem);
		line-height: 1;
	}

	.certificates {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
		gap: 2rem;
		margin-top: 2rem;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 10px;
	}

	section p {
		margin: 0.5rem 0;
	}

	a {
		color: rgb(114, 4, 4);
	}
</style>

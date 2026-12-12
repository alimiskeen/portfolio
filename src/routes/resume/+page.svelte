<script>
	import Meta from '$lib/Meta.svelte';
	import resumeUrl from '$lib/Oct 2026 Ali Almiskeen Resume.pdf?url';
</script>

<Meta
	title="Ali Almiskeen's Resume | Mechanical Engineer"
	shareTitle="Ali Almiskeen's Resume"
	description="Resume of Ali Almiskeen, a mechanical engineer who has worked at LAM Research, Consolidated Precision Products and Collins Aerospace. View or download it."
/>

<main class="resume-page">
	<header class="resume-header">
		<div>
			<p class="eyebrow">Ali Almiskeen</p>
			<h1>Resume</h1>
		</div>
		<a class="download-link" href={resumeUrl} download="Ali Almiskeen Resume.pdf">
			Download PDF <span aria-hidden="true">↓</span>
		</a>
	</header>

	<section class="document" aria-label="Resume document">
		<object title="Ali Almiskeen resume" data={resumeUrl} type="application/pdf">
			<p class="fallback">
				Your browser can’t display the PDF.
				<a href={resumeUrl}>Open the resume</a> or download it above.
			</p>
		</object>
	</section>
</main>

<style>
	.resume-page {
		width: min(100% - 2rem, 70rem);
		margin: 0 auto;
		padding: clamp(2rem, 6vw, 5rem) 0;
	}

	.resume-header {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		padding-bottom: 1.5rem;
	}

	.eyebrow {
		margin: 0 0 0.5rem;
		font-size: 0.8rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		opacity: 0.7;
	}

	h1 {
		margin: 0;
		font-size: clamp(2.5rem, 6vw, 4rem);
		line-height: 1;
	}

	.download-link {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.75rem 1rem;
		border: 1px solid currentColor;
		border-radius: 999px;
		color: inherit;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
	}

	.download-link:hover {
		background: #000;
		color: #fff;
	}

	.document {
		position: relative;
		min-height: 75vh;
		background: #f1f1f1;
		box-shadow: 0 1rem 3rem rgb(0 0 0 / 12%);
	}

	object {
		display: block;
		width: 100%;
		height: 82vh;
		min-height: 38rem;
		border: 0;
	}

	.fallback {
		margin: 0;
		padding: 1rem;
		text-align: center;
	}

	@media (max-width: 36rem) {
		.resume-header {
			align-items: start;
			flex-direction: column;
		}

		object {
			height: 75vh;
			min-height: 32rem;
		}
	}
</style>

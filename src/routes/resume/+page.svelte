<script>
	import Meta from '$lib/Meta.svelte';

	const resumeUrl = '/resume.pdf';

	const jobs = [
		{
			dates: 'Aug 2025 to Aug 2026',
			company: 'LAM Research',
			role: 'Mechanical test engineer, contract',
			work: [
				'Designed a compact sensor recorder in Siemens NX for cleanroom testing. It replaced bulky laptop setups and their software licenses.',
				'Redesigned a baffle’s airflow, so a repair takes a $9 part instead of a $305 circuit board assembly.',
				'Sourced and tested replacement temperature sensors, saving $277k.'
			]
		},
		{
			dates: 'May 2024 to Aug 2025',
			company: 'Consolidated Precision Products',
			role: 'Mechanical design engineer',
			work: [
				'Designed a locking fixture from CNC-machined and 3D-printed parts that standardized how casting cores are assembled.',
				'Set up the company-wide SolidWorks PDM system.',
				'3D-scanned cast parts and ran a factory-floor pilot for tracking defects.'
			]
		},
		{
			dates: 'Aug 2023 to May 2024',
			company: 'American Trailer Works',
			role: 'Mechanical engineer and BOM specialist',
			work: [
				'Built a tool that cut bill of materials lead time from 240 hours to 96 for a time-critical task.',
				'Checked high-load designs with hand calculations and finite element analysis (FEA).'
			]
		},
		{
			dates: 'Feb 2023 to Aug 2023',
			company: 'Dometic Group',
			role: 'Mechanical design engineer',
			work: [
				'Drew and toleranced parts for plastic injection molding.',
				'Ran 1D and 3D tolerance stack-ups on mechanism assemblies, using PTC Creo.'
			]
		},
		{
			dates: 'Nov 2022 to Jan 2023',
			company: 'LAM Research',
			role: 'Mechanical test engineer',
			work: [
				'Ran flow balance and thermal tests on a coolant mixing manifold.',
				'Used Python to analyze test data that was too large for the usual tools.'
			]
		},
		{
			dates: 'June 2022 to Sep 2022',
			company: 'Collins Aerospace',
			role: 'Mechanical drafting engineer',
			work: [
				'Led a drafting team on the CH-53 helicopter.',
				'Drew flight-critical parts in Siemens NX, including ramp extensions and restraints.'
			]
		}
	];

	const skills = [
		['Design and CAD', 'PTC Creo, SolidWorks, Siemens NX, mechanisms, actuators and linkages'],
		[
			'Analysis',
			'Hand calculations, GD&T (ASME Y14.5), tolerance stack-ups, FEA, structural and thermal modeling'
		],
		['Making things', 'FDM and SLA 3D printing, machine shop tools, mill, welding, CNC'],
		[
			'Testing',
			'Data acquisition (DAQ) systems and pressure, thermal, flow, humidity and dew point sensors'
		],
		['Programming and systems', 'Python, C++, C#, Arduino/C, MATLAB, PLM/PDM, Microsoft Suite']
	];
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

	<section>
		<h2>Experience</h2>
		<p>From Feb 2022 to Aug 2025, I did these jobs as an employee of L&T Technology Services.</p>
		<ul class="rows">
			{#each jobs as { dates, company, role, work }}
				<li>
					<div><strong>{company}</strong><br />{role}<br />{dates}</div>
					<ul>
						{#each work as item}
							<li>{item}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</section>

	<section>
		<h2>Skills</h2>
		<ul class="rows">
			{#each skills as [name, list]}
				<li><strong>{name}</strong><span>{list}</span></li>
			{/each}
		</ul>
	</section>

	<section>
		<h2>Education</h2>
		<ul class="rows">
			<li>
				<div><strong>University of Utah</strong><br />Fall 2016 to Spring 2021</div>
				<div>
					B.S. in mechanical engineering, with a minor in computer science. I was mechanical lead of
					the Utah Student Robotics team, which placed 2nd nationally in NASA’s Lunabotics
					challenge.
				</div>
			</li>
		</ul>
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

	.download-link:hover,
	.download-link:focus-visible {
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

	section:not(.document) {
		padding-top: 4rem;
		line-height: 1.6;
	}

	h2 {
		margin: 0 0 1rem;
		line-height: 1.2;
	}

	.rows {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.rows > li {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 0.5rem 2rem;
		padding: 1rem 0;
		border-top: 1px solid black;
	}

	.rows ul {
		margin: 0;
		padding-left: 1.25rem;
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

		.rows > li {
			grid-template-columns: 1fr;
		}

		object {
			height: 75vh;
			min-height: 32rem;
		}
	}
</style>

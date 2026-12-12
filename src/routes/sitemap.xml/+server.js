import { projects } from '$lib/projects/projectDatabase.js';
import { SITE } from '$lib/site.js';

export const prerender = true;

const pages = [
	'/',
	'/work',
	...Object.keys(projects).map((project) => `/work/${project}`),
	'/resume',
	'/certificates',
	'/contact'
];

export function GET() {
	const urls = pages.map((page) => `<url><loc>${SITE}${page}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}

import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter(),
		// The address written into each page's sharing tags
		prerender: { origin: 'https://alimiskeen.com' }
	}
};

export default config;

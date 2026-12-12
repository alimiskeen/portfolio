import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit(),
		{
			// SvelteKit 2.12+ recognizes Svelte 4 by the exact source text of onMount, which esbuild
			// reformats in server builds, so every page returns 500. Remove after upgrading to Svelte 5.
			name: 'keep-svelte-4-detectable',
			enforce: 'post',
			config: {
				order: 'post',
				handler: (config) => (config.build?.ssr ? { build: { target: 'esnext' } } : undefined)
			}
		}
	]
});

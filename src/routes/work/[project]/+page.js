// @ts-nocheck
import { projects } from '$lib/projects/projectDatabase.js';
import { error, redirect } from '@sveltejs/kit';

// Addresses from the old Squarespace site, so existing links and search results keep working
const moved = {
	rockerbogie: 'carbon',
	drumdigger: 'bucket',
	'wireless-charger-phone-stand': 'charger',
	syringeballast: 'ballast',
	extendablearms: 'arms',
	waterdrone: 'aquatic',
	'rgb-led-ceiling': 'rgb',
	perchingdrone: 'perching'
};

// Nothing links to the old addresses, so list them for the build
export const entries = () =>
	[...Object.keys(projects), ...Object.keys(moved)].map((project) => ({ project }));

export async function load({ params }) {
	if (Object.hasOwn(moved, params.project)) {
		throw redirect(301, `/work/${moved[params.project]}`);
	}
	if (!Object.hasOwn(projects, params.project)) {
		throw error(404, 'Page not found!');
	}
	return projects[params.project];
}

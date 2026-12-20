import Portfolio from './portfolio.svelte';
import Carbon from './Carbon.svelte';
import Bucket from './Bucket.svelte';
import Charger from './Charger.svelte';
import Ballast from './Ballast.svelte';
import Arms from './Arms.svelte';
import Aquatic from './Aquatic.svelte';
import Rgb from './Rgb.svelte';
import Perching from './Perching.svelte';
import Designs from './Designs.svelte';
import Sharelist from './Sharelist.svelte';

/** `tabTitle` is the title in search results and the browser tab, when `title` is too long or vague. */
export const projects = {
	portfolio: {
		url: 'portfolio',
		description:
			'How I built this portfolio with HTML, CSS, JavaScript and Svelte, what I learned along the way, and how AI tools helped me finish it.',
		title: 'This Website!',
		tabTitle: 'How I Built This Website',
		tags: ['CS', 'GD', 'AI'],
		picture: '/code-snippit.png',
		share: '/share/portfolio.jpg',
		page: Portfolio
	},
	sharelist: {
		url: 'sharelist',
		description:
			'A web app I built with AI for families and friends: shared checklists with a price on every line, edited live by anyone with the link.',
		title: 'Sharelist',
		tabTitle: 'Sharelist: Live Shared Checklists with Costs',
		tags: ['CS', 'AI'],
		picture: '/sharelist/home.jpg',
		page: Sharelist
	},
	carbon: {
		url: 'carbon',
		description:
			'A lightweight rocker-bogie suspension with hollow carbon fiber arms, made for a NASA Robotic Mining Competition robot. See the molds, layup and assembly.',
		title: 'Carbon Fiber Rocker-Bogie',
		tags: ['ME', 'MFE'],
		picture: '/Designs-39.jpg',
		share: '/share/carbon.jpg',
		page: Carbon
	},
	bucket: {
		url: 'bucket',
		description:
			'A rotating bucket drum that mines regolith for a NASA Robotic Mining Competition robot. It digs spinning one way and empties spinning the other.',
		title: 'Bucket Drum Digger Design',
		tags: ['ME', 'MFE'],
		picture: '/Designs-09.jpg',
		share: '/share/bucket.jpg',
		page: Bucket
	},
	charger: {
		url: 'charger',
		description:
			'A desk stand that holds a phone upright while it charges wirelessly. One version holds the phone on a ledge, the other with magnets.',
		title: 'Wireless Charger phone stand',
		tabTitle: 'Wireless Charger Phone Stand',
		tags: ['ME', 'ID', 'BLZ'],
		picture: '/20230523_220003.jpg',
		share: '/share/charger.jpg',
		page: Charger
	},
	ballast: {
		url: 'ballast',
		description:
			'A compact ballast system that lets a drone travel underwater. A one-way chain drives a syringe, and an encoder tracks how much water it holds.',
		title: 'Ballast System using a one-way chain and a syringe',
		tabTitle: 'One-Way Chain Syringe Ballast System',
		tags: ['ME'],
		picture: '/syringe.jpg',
		share: '/share/ballast.jpg',
		page: Ballast
	},
	arms: {
		url: 'arms',
		description:
			'Thin aluminum sliding arms that extend the bucket drum digger on a NASA Robotic Mining Competition robot, then lock with a spring-loaded pin.',
		title: 'Aluminum Extendable Arms',
		tags: ['ME', 'MFE'],
		picture: '/Designs-12.jpg',
		share: '/share/arms.jpg',
		page: Arms
	},
	aquatic: {
		url: 'aquatic',
		description:
			'A design for a four-propeller drone that flies and travels underwater. Four syringes take in water to sink, then shift it to keep the drone level.',
		title: 'Development of an Unmanned Aerial-Aquatic Drone with Buoyancy Control',
		tabTitle: 'Aerial-Aquatic Drone with Buoyancy Control',
		tags: ['ME'],
		picture: '/Capture1.jpg',
		share: '/share/aquatic.jpg',
		page: Aquatic
	},
	rgb: {
		url: 'rgb',
		description:
			'A room ceiling covered in LED strips, where every light can be set to its own color. It runs moving patterns and can react to live stream events.',
		title: 'RGB Ceiling Project',
		tabTitle: 'RGB LED Ceiling Project',
		tags: ['ME', 'CS'],
		picture: '/rgb-ceiling/window.jpg',
		share: '/share/rgb.jpg',
		page: Rgb
	},
	perching: {
		url: 'perching',
		description:
			'A six-propeller drone designed to grip a power line and recharge from it. It collects over 120 times more power than the version before it.',
		title:
			'Design and Evaluation of an Enhanced Perching Hexacopter Drone for Harvesting Energy from Power Lines',
		tabTitle: 'Perching Hexacopter Drone for Power Lines',
		tags: ['ME', 'CS'],
		picture: '/gghgfhf.jpg',
		share: '/share/perching.jpg',
		page: Perching
	},
	designs: {
		url: 'designs',
		description:
			'Smaller designs by Ali Almiskeen: a balloon-powered boat, a two-wheeled robot with an arm, a cup with a hollow handle, a robot wheel mount and more.',
		title: 'Various Designs',
		tags: ['ID', 'ME'],
		picture: '/designs/robot.jpg',
		share: '/share/designs.jpg',
		page: Designs
	}
};

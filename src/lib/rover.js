// Geometry for the home page rover. Lengths are in wheel radii, y points up, angles are radians.

/** @typedef {[number, number]} Point */

const ROCK_GAP = 6.2;
export const BOGIE = 3.7; // rear wheel to middle wheel
/** @type {Point} */
const PIVOT = [1.85, 2]; // bogie pivot, from the rear wheel
/** @type {Point} */
const FRONT = [6.3, -2]; // front wheel, from the bogie pivot
/** @type {Point} */
const BODY = [2.7, 1.7]; // body pivot, from the bogie pivot
export const ROCKER = Math.hypot(...FRONT);

/**
 * Same rocks on every visit
 * @param {number} n
 */
const random = (n) => {
	const s = Math.sin(n * 127.1) * 43758.5453;
	return s - Math.floor(s);
};

/** @param {number} x */
const hills = (x) => 0.45 * Math.sin(x * 0.19) + 0.28 * Math.sin(x * 0.47 + 1);

/** @param {number} i */
function rock(i) {
	const width = 0.9 + random(i) * 1.1;
	return {
		x: i * ROCK_GAP + random(i + 50) * 2.4,
		width,
		height: width * (0.5 + random(i + 99) * 0.35),
		tilt: random(i + 7) - 0.5
	};
}

/** @param {number} x */
export function ground(x) {
	let y = hills(x);
	const nearest = Math.floor(x / ROCK_GAP);
	for (let i = nearest - 1; i <= nearest + 1; i++) {
		const r = rock(i);
		const offset = (x - r.x) / r.width;
		if (Math.abs(offset) < 1) {
			const slope = Math.min(1, (1 - Math.abs(offset)) * 2.1);
			y = Math.max(y, hills(r.x) + r.height * slope * (1 + r.tilt * offset));
		}
	}
	return y;
}

/**
 * Lowest a wheel can sit at x without sinking into the ground
 * @param {number} x
 * @returns {Point}
 */
function wheel(x) {
	let y = -Infinity;
	for (let i = -10; i <= 10; i++) {
		const d = i / 10;
		y = Math.max(y, ground(x + d) + Math.sqrt(1 - d * d));
	}
	return [x, y];
}

/** @type {(a: Point, b: Point) => number} */
export const distance = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** @type {(a: Point, b: Point) => number} */
const angle = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
/** @type {(origin: Point, point: Point, angle: number) => Point} */
const turn = ([ox, oy], [x, y], t) => [
	ox + x * Math.cos(t) - y * Math.sin(t),
	oy + x * Math.sin(t) + y * Math.cos(t)
];

/**
 * The wheel position ahead of `from` that is exactly one link length away
 * @param {Point} from
 * @param {number} length
 */
function reach(from, length) {
	let near = from[0] + length * 0.3;
	let far = from[0] + length;
	for (let i = 0; i < 24; i++) {
		const middle = (near + far) / 2;
		if (distance(from, wheel(middle)) < length) near = middle;
		else far = middle;
	}
	return wheel((near + far) / 2);
}

/**
 * Where every part sits when the rear wheel is at x
 * @param {number} x
 */
export function pose(x) {
	const rear = wheel(x);
	const middle = reach(rear, BOGIE);
	const bogieAngle = angle(rear, middle);
	const pivot = turn(rear, PIVOT, bogieAngle);
	const front = reach(pivot, ROCKER);
	const rockerAngle = angle(pivot, front) - Math.atan2(FRONT[1], FRONT[0]);
	return {
		wheels: [rear, middle, front],
		bogieAngle,
		pivot,
		rockerAngle,
		body: turn(pivot, BODY, rockerAngle)
	};
}

// @ts-nocheck - Node's types are not installed
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOGIE, ROCKER, distance, ground, pose } from './rover.js';

test('the links keep their length and every wheel stays on the ground', () => {
	for (let x = 0; x <= 200; x += 0.25) {
		const { wheels, pivot } = pose(x);
		assert.ok(Math.abs(distance(wheels[0], wheels[1]) - BOGIE) < 0.02, `bogie length at ${x}`);
		assert.ok(Math.abs(distance(pivot, wheels[2]) - ROCKER) < 0.02, `rocker length at ${x}`);
		for (const [wx, wy] of wheels) {
			let gap = Infinity;
			for (let d = -1; d <= 1; d += 0.02) {
				gap = Math.min(gap, distance([wx, wy], [wx + d, ground(wx + d)]) - 1);
			}
			assert.ok(Math.abs(gap) < 0.06, `wheel is ${gap} off the ground at ${wx}`);
		}
	}
});

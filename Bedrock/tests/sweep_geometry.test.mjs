import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeSweepDirection,
  projectSweepPoint,
  filterSweepPoints,
} from "../FG_Addon_BP/scripts/sweep_geometry.js";

const origin = { x: 0, y: 0, z: 0 };
const forward = { x: 0, z: 1 };

const geometry = {
  reach: 2,
  halfWidth: 1,
  minVertical: -0.5,
  maxVertical: 2,
  minForward: -0.15,
};

test("sweep direction is normalized and has a safe fallback", () => {
  assert.deepEqual(normalizeSweepDirection({ x: 3, z: 4 }), { x: 0.6, z: 0.8 });
  assert.deepEqual(normalizeSweepDirection({ x: 0, z: 0 }), { x: 0, z: 1 });
  assert.deepEqual(normalizeSweepDirection({ x: NaN, z: 1 }), { x: 0, z: 1 });
});

test("projects points into forward, lateral, and vertical sweep axes", () => {
  const projection = projectSweepPoint(origin, forward, { x: 0.5, y: 2, z: 2 });
  assert.deepEqual(projection, {
    forwardDistance: 2,
    lateralDistance: -0.5,
    verticalOffset: 2,
  });
});

test("vertical sweep includes elevated targets inside the approved reference volume", () => {
  const points = [
    { id: "ground", location: { x: 0, y: 0, z: 1 } },
    { id: "airborne-at-limit", location: { x: 0, y: 2, z: 2 } },
    { id: "too-high", location: { x: 0, y: 2.1, z: 2 } },
    { id: "too-far", location: { x: 0, y: 0, z: 2.1 } },
  ];
  assert.deepEqual(
    filterSweepPoints(origin, forward, points, geometry).map((point) => point.id),
    ["ground", "airborne-at-limit"],
  );
});

test("sweep excludes targets behind the attacker and outside its lateral width", () => {
  const points = [
    { id: "front", location: { x: 0, y: 0, z: 1 } },
    { id: "behind", location: { x: 0, y: 0, z: -1 } },
    { id: "side", location: { x: 1.1, y: 0, z: 1 } },
  ];
  assert.deepEqual(
    filterSweepPoints(origin, forward, points, geometry).map((point) => point.id),
    ["front"],
  );
});

test("sweep candidates are ordered from the nearest forward target", () => {
  const points = [
    { id: "far", location: { x: 0, y: 0, z: 1.9 } },
    { id: "near", location: { x: 0.2, y: 0, z: 1 } },
    { id: "middle", location: { x: -0.2, y: 0, z: 1.5 } },
  ];
  assert.deepEqual(
    filterSweepPoints(origin, forward, points, geometry).map((point) => point.id),
    ["near", "middle", "far"],
  );
});

test("invalid sweep geometry and malformed locations safely return no targets", () => {
  const points = [
    { id: "invalid", location: { x: Infinity, y: 0, z: 1 } },
    { id: "missing", location: undefined },
  ];
  assert.deepEqual(filterSweepPoints(origin, forward, points, geometry), []);
  assert.deepEqual(filterSweepPoints(origin, forward, points, { reach: -1 }), []);
});


test("two-block reach includes its boundary and excludes anything beyond it", () => {
  const points = [
    { id: "at-limit", location: { x: 0, y: 0, z: 2 } },
    { id: "beyond-limit", location: { x: 0, y: 0, z: 2.001 } },
  ];
  assert.deepEqual(
    filterSweepPoints(origin, forward, points, geometry).map((point) => point.id),
    ["at-limit"],
  );
});

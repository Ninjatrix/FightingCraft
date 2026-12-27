// Pure geometry helpers for the Warrior Style horizontal/vertical sweep tests.
// Coordinates are projected onto a horizontal forward axis; vertical limits are
// measured from the attacker's feet/location. These dimensions are provisional
// hitbox references and must be calibrated in Minecraft.

export function normalizeSweepDirection(direction) {
    const x = Number(direction?.x);
    const z = Number(direction?.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) return { x: 0, z: 1 };
    const length = Math.hypot(x, z);
    if (length < 0.0001) return { x: 0, z: 1 };
    return { x: x / length, z: z / length };
}

export function projectSweepPoint(origin, direction, point) {
    const dx = Number(point?.x) - Number(origin?.x);
    const dy = Number(point?.y) - Number(origin?.y);
    const dz = Number(point?.z) - Number(origin?.z);
    if (![dx, dy, dz].every(Number.isFinite)) return null;

    const forward = normalizeSweepDirection(direction);
    return {
        forwardDistance: dx * forward.x + dz * forward.z,
        lateralDistance: dx * -forward.z + dz * forward.x,
        verticalOffset: dy,
    };
}

/**
 * Return points inside a forward-facing sweep, sorted from nearest to farthest.
 * Each input should have a stable id and a location {x, y, z}.
 */
export function filterSweepPoints(origin, direction, points, geometry) {
    if (!origin || !Array.isArray(points) || !geometry) return [];

    const reach = Number(geometry.reach);
    const halfWidth = Number(geometry.halfWidth);
    const minVertical = Number(geometry.minVertical);
    const maxVertical = Number(geometry.maxVertical);
    const minForward = Number.isFinite(geometry.minForward) ? Number(geometry.minForward) : -0.15;
    if (![reach, halfWidth, minVertical, maxVertical, minForward].every(Number.isFinite)) return [];
    if (reach <= 0 || halfWidth < 0 || minVertical > maxVertical) return [];

    const results = [];
    for (const point of points) {
        if (point?.id === undefined || point?.id === null) continue;
        const projection = projectSweepPoint(origin, direction, point.location);
        if (!projection) continue;
        if (projection.forwardDistance < minForward || projection.forwardDistance > reach) continue;
        if (Math.abs(projection.lateralDistance) > halfWidth) continue;
        if (projection.verticalOffset < minVertical || projection.verticalOffset > maxVertical) continue;
        results.push({ ...point, projection });
    }

    results.sort((a, b) => {
        const forwardDelta = a.projection.forwardDistance - b.projection.forwardDistance;
        if (Math.abs(forwardDelta) > 0.0001) return forwardDelta;
        return Math.abs(a.projection.lateralDistance) - Math.abs(b.projection.lateralDistance);
    });
    return results;
}

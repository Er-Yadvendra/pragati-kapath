# Solution: Triangle-Based Surface Sampling

## The Fix We Need

Instead of sampling vertices, we need to sample from **triangle faces** to ensure every surface area gets proper coverage.

---

## Implementation Strategy

### Step 1: Extract All Triangles
```typescript
// Loop through all meshes
// For each mesh, get geometry
// Extract triangle indices and positions
// Calculate triangle areas
```

### Step 2: Area-Weighted Sampling
```typescript
// Large triangles → more samples
// Small triangles → fewer samples (but still proportional)
// Total samples = 100,000
```

### Step 3: Random Point on Triangle
```typescript
// For each sample:
// 1. Pick a random triangle (weighted by area)
// 2. Pick a random point on that triangle's surface
// 3. Calculate normal at that point
// 4. Apply chromatic variation and lighting
```

---

## Why This Works

✅ **Uniform Coverage**: Every surface area gets points proportional to its size
✅ **Thin Parts Visible**: Even thin spokes get points because they're sampled from triangles
✅ **Complete Model**: No missing parts
✅ **Museum Quality**: True surface sampling = professional result

---

## Code Structure

```typescript
// 1. Collect all triangles with areas
const triangles: Triangle[] = [];

// 2. Calculate cumulative area distribution
const cumulativeAreas = calculateCumulativeAreas(triangles);

// 3. Sample 100k points
for (let i = 0; i < PARTICLE_COUNT; i++) {
  // Pick triangle (weighted by area)
  const triangle = pickTriangleByArea(cumulativeAreas);
  
  // Pick random point on triangle surface
  const point = randomPointOnTriangle(triangle);
  
  // Calculate normal
  const normal = triangle.normal;
  
  // Apply color and brightness
  // ...
}
```

---

This is the **proper solution** that will give you the complete, visible bicycle model you want.



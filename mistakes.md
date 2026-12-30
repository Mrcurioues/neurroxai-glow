# Mistakes & Learned Lessons

## 2026-10-01: Dynamic State vs Pristine GLTF Constants for 3D Node Pivot Compensation
- **Problem**: Storing initial node transform in component `userData` during runtime caused state drift and shoulder detachment during React re-renders or HMR reloads.
- **Fix**: Extracted pristine base position and pivot offset vectors directly from the GLTF model header constants (`BASE_ARM_POS` = `[-0.0160894, 0.0579912, -0.2116674]`). Position recalculation using `BASE_ARM_POS + PIVOT_OFFSET - applyEuler(PIVOT_OFFSET)` on every frame guarantees 0mm joint displacement across all rotation angles.

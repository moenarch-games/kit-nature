# Greyhaven nature

A small first set for a landscape: one broadleaf tree, one conifer, three rocks and three bushes, light enough to be scattered by the hundred. The keys are `greyhaven.nature.tree.*`, `.rock.1` to `.3` and `.bush.1` to `.3`. Trees, rocks and bushes come with levels of detail, the trees also with crossed cards for the distance, and each rock with a convex hull to collide with.

- **Trees:** the trunks of Quaternius' `CommonTree_1` and `Pine_1`, with crowns of leaf and needle cards made by asset-tooling's `broadleaf_crown.py` and `conifer_crown.py`.
- **Rocks:** made by the Geometry Nodes rock steps (`src/nature-rocks.ts` in asset-tooling) and baked with a Poly Haven scan.
- **Bushes:** [`recipes/nature_bush.py`](recipes/nature_bush.py).
- **Build:** `ASSET_TOOLING_BLENDER=<blender> bun kits/greyhaven-nature.ts`. In asset-tooling, first run `git lfs pull --include="assets/canonical/quaternius.*/**,assets/canonical/poly-haven.*/**"`.
- **Release:** `greyhaven-nature` in this repository, and a numbered copy of each build. `lineage.json` is also its descriptor.
- **Sources:** Quaternius' Stylized Nature MegaKit and Poly Haven, both CC0.

The seeds, sizes and card counts are at the top of [`greyhaven-nature.ts`](greyhaven-nature.ts). For richer trees, rocks and bushes see [`greyhaven-trees`](greyhaven-trees.md), [`greyhaven-pines`](greyhaven-pines.md), [`limestone-rocks`](limestone-rocks.md) and [`woodland-bushes`](woodland-bushes.md).

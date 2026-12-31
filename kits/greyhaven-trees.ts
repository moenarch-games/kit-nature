// Build and release the Greyhaven broadleaf trees (kits/greyhaven-trees.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/greyhaven-trees.ts [--textures full|half]
// asset-tooling's tree editor grows the same trees, so the script, the recipe and the saved settings are there:
// scripts/build-greyhaven-trees.ts, adapters/blender/greyhaven_trees.py and assets/recipes/greyhaven-trees.json.
import { buildGreyhavenTrees, TREES_TAR_NAME } from "asset-tooling/scripts/build-greyhaven-trees.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. */
export const BUDGET = { materials: 11, textureMemoryMB: 18, downloadMB: 21, maxTriangles: 9000, maxDrawCalls: 2 };

if (import.meta.main) await releaseKit({ name: "greyhaven-trees", tar: TREES_TAR_NAME, budget: BUDGET, build: buildGreyhavenTrees });

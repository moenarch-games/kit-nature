// Build and release the limestone rocks (kits/limestone-rocks.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/limestone-rocks.ts [--textures full|half]
// asset-tooling tests its rock steps on this kit, and other rocks take from its recipe, so what defines it is there:
// scripts/build-limestone-rocks.ts, adapters/blender/limestone_rocks.py and adapters/blender/limestone-rocks.workflow.json.
import { buildLimestoneRocks, LIMESTONE_KIT } from "asset-tooling/scripts/build-limestone-rocks.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. */
export const BUDGET = { materials: 1, textureMemoryMB: 13, downloadMB: 7 };

if (import.meta.main) await releaseKit({ name: LIMESTONE_KIT.release, tar: LIMESTONE_KIT.tarName, budget: BUDGET, build: buildLimestoneRocks });

// Build and release the Greyhaven pines, spruces and firs (kits/greyhaven-pines.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/greyhaven-pines.ts [--textures full|half]
// asset-tooling's tree editor grows the same trees, so the script, the recipe and the saved settings are there:
// scripts/build-greyhaven-pines.ts, adapters/blender/greyhaven_pines.py and assets/recipes/greyhaven-pines.json.
import { buildGreyhavenPines, PINES_TAR_NAME } from "asset-tooling/scripts/build-greyhaven-pines.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. */
export const BUDGET = { materials: 3, textureMemoryMB: 24.6, downloadMB: 28.8 };

if (import.meta.main) await releaseKit({ name: "greyhaven-pines", tar: PINES_TAR_NAME, budget: BUDGET, build: buildGreyhavenPines });

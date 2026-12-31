// Build and release the woodland bushes (kits/woodland-bushes.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/woodland-bushes.ts [--textures full|half]
// asset-tooling tests its impostors on this kit, so what defines it is there: scripts/build-woodland-bushes.ts and
// adapters/blender/woodland_bushes.py.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { buildWoodlandBushes, resolveWoodlandBushRecipe, WOODLAND_BUSHES_TAR_NAME } from "asset-tooling/scripts/build-woodland-bushes.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. */
export const BUDGET = { materials: 3, textureMemoryMB: 6.5, downloadMB: 7.5, maxTriangles: 3000, maxDrawCalls: 2 };

if (import.meta.main) await releaseKit({
  name: "woodland-bushes", tar: WOODLAND_BUSHES_TAR_NAME, budget: BUDGET, files: ["recipe.json"],
  build: async (options) => {
    const built = await buildWoodlandBushes({ ...options, recipe: resolveWoodlandBushRecipe() });
    await writeFile(path.join(options.outDir, "recipe.json"), `${JSON.stringify(built.recipe, null, 2)}\n`);
    return built;
  },
});

// What the scripts of this folder share: a kit reads its recipes from recipes/, or asset-tooling's where several of its kits
// use one, and its build becomes the files of its release.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { readKitRecipe, runGameKit } from "asset-tooling/game-kit.ts";

const REPOSITORY = path.join(import.meta.dirname, "..");
type Options = Parameters<typeof runGameKit>[0];

export const readRecipe = (name: string) => readKitRecipe(path.join(import.meta.dirname, "recipes"), name);

/** The command line of a kit whose build packs `tar` and returns its descriptor. */
export function releaseKit({ name, tar, budget, descriptor = "descriptor.json", files = [], build }: {
  name: string; tar: string; budget: NonNullable<Options["budget"]>; descriptor?: string; /** What the release has beside the usual files. */ files?: string[]; build: (options: { outDir: string; log: (line: string) => void }) => Promise<Awaited<ReturnType<Options["build"]>> & { descriptor: unknown }>;
}) {
  return runGameKit({
    repository: REPOSITORY, name, budget, files: [tar, `${tar}.sha256`, "export.ref.json", descriptor, ...files],
    build: async (options) => {
      const built = await build(options);
      await writeFile(path.join(path.dirname(built.bundleDir), descriptor), `${JSON.stringify(built.descriptor, null, 2)}\n`);
      return built;
    },
  });
}

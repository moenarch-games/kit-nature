# Greyhaven trees

![Every tree of the kit beside a person](greyhaven-trees.jpg)

Broadleaf trees for a temperate wood: a mature and a young oak and beech, birch, alder, dead oaks and saplings, 24 individuals in all. MTree (Modular Tree) grows them. Each has three levels of detail and an impostor for the distance, wind weights, and a collision shape for its trunk.

asset-tooling's tree editor grows the same trees, so what defines them is there: the full guide with sizes, wind, levels and materials is [`greyhaven-trees.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/greyhaven-trees.md), beside the build script, the recipe and the saved settings.

- **Build:** `ASSET_TOOLING_BLENDER=<blender> bun kits/greyhaven-trees.ts`. In asset-tooling, first run `bun scripts/install-mtree.ts`, `bun scripts/fetch-world-sources.ts --mtree-only` and `git lfs pull --include="assets/canonical/quaternius.*/**,assets/canonical/poly-haven.*/**"`.
- **Release:** `greyhaven-trees` in this repository, and a numbered copy of each build.
- **Sources:** the furrowed bark is from Quaternius' Stylized Nature MegaKit, CC0. Leaves and the other barks are our own.

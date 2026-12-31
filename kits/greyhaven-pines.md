# Greyhaven pines

![The conifers beside a person](greyhaven-pines.jpg)

Conifers for uplands and old forests: Scots pines, one of them windswept, a dead one and a sapling, spruces from young to 36 m, a silver fir of 38 m, and a scatter of needle litter. MTree (Modular Tree) grows the spruces and the fir. Each tree has three levels of detail and an impostor for the distance.

asset-tooling's tree editor grows the same trees, so what defines them is there: the full guide with sizes, levels and materials is [`greyhaven-pines.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/greyhaven-pines.md), beside the build script, the recipe and the saved settings.

- **Build:** `ASSET_TOOLING_BLENDER=<blender> bun kits/greyhaven-pines.ts`. In asset-tooling, first run `bun scripts/install-mtree.ts` and `git lfs pull --include="assets/canonical/quaternius.*/**,assets/canonical/poly-haven.*/**"`.
- **Release:** `greyhaven-pines` in this repository, and a numbered copy of each build.
- **Sources:** the furrowed bark is from Quaternius' Stylized Nature MegaKit, the fir sprigs from Poly Haven, both CC0. The rest is our own.

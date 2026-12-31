# Limestone rocks

![Outcrops, a ledge, blocks and scree](limestone-rocks.jpg)

Greyhaven's rock: low, level-bedded outcrops, a long ledge, square-edged fallen blocks and loose scree, built to the [kit standard](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/kit-standard.md) ([#536](https://github.com/moritzbrantner/asset-tooling/issues/536)). Rock kits come one per geology, the way the [Outpost](https://github.com/moenarch-games/kit-places/blob/main/kits/outpost-kit.md) and [sandstone](https://github.com/moenarch-games/kit-places/blob/main/kits/sandstone-kit.md) kits are separate house kits, so an area picks its own. It is a reproducible Blender recipe, [`limestone_rocks.py`](https://github.com/moritzbrantner/asset-tooling/blob/main/adapters/blender/limestone_rocks.py), released as `limestone-rocks` (`limestone-rocks.kit.tar`). No game places it yet.

## Build

```sh
ASSET_TOOLING_BLENDER=<blender> bun kits/limestone-rocks.ts [--textures full|half]
```

[`build-limestone-rocks.ts`](https://github.com/moritzbrantner/asset-tooling/blob/main/scripts/build-limestone-rocks.ts) runs the recipe once per piece, imports each GLB through `scene.import.gltf@2`, makes `lod1` and `lod2` with [`nature_lod.py`](https://github.com/moritzbrantner/asset-tooling/blob/main/adapters/blender/nature_lod.py), packs the baked maps into one atlas and encodes it to KTX2. It takes about 5 minutes and needs KTX-Software's `ktx` CLI and the hydrated scans, but no network or GPU. Snap Blender reads and writes only under `$HOME`, so set `TMPDIR` there.

```sh
git -C ../asset-tooling lfs pull --include="assets/canonical/poly-haven.rock-face-03-*/**,assets/canonical/poly-haven.forrest-ground-01-diff-2k-jpg/**,assets/canonical/poly-haven.rocks-ground-02-diff-2k-jpg/**,assets/canonical/poly-haven.mossy-rock-diff-2k-jpg/**,assets/canonical/poly-haven.rock-moss-set-0*/**,assets/canonical/poly-haven.namaqualand-boulder-03-*/**"
```

The recipe reuses the sculpt, bake and atlas steps of [`cliff_outcrop.py`](https://github.com/moritzbrantner/asset-tooling/blob/main/adapters/blender/cliff_outcrop.py), which it reads as a declared input and does not change. Its colours are the terrain's own CC0 Poly Haven scans (`rock_face_03`, `forrest_ground_01`, `rocks_ground_02`, `mossy_rock`), each divided by its mean and multiplied by mmorpg's ground palette, so a rock matches the ground around it. The atlas step packs the baked colour through Greyhaven's [stone grade](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/stone-grade.md) (`stone_grade.py`, the input `grade`, #1000).

**Outcrops and ledge from the graph steps ([#1239](https://github.com/moritzbrantner/asset-tooling/issues/1239)).** `outcrop-1`, `outcrop-2` and `ledge` run the same steps as a Studio graph: [Bedded Rock](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/geometry-nodes.md#bedded-rock) → Simplify Mesh → Bake Rock Surface → Levels of Detail → Check Levels, and Collision Mesh from the sculpt ([mesh operations](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/geometry-nodes.md#mesh-operations)). The first three steps and their settings are the kit's saved graph ([Edit](#edit)); the levels, their check and the hull follow from `LIMESTONE_LOD_CHAIN` and the graph's lean, bury and triangles. The recipe then packs their maps into the atlas with the other pieces'. The recipe's own sculpt (`bedded_arrays`) stays for the wolf den and as the reference `rock-surface.test.ts` compares the bake with. [Before and after in Worldgen](https://github.com/moritzbrantner/asset-tooling/blob/main/review/limestone-rocks/graph-steps/worldgen-outcrop-1-old-left-new-right.jpg), and [the other two pieces](https://github.com/moritzbrantner/asset-tooling/blob/main/review/limestone-rocks/graph-steps/worldgen-outcrop-2-ledge-old-left-new-right.jpg).

**Blocks and scree from CC0 scans ([#1139](https://github.com/moritzbrantner/asset-tooling/issues/1139), [rock scans](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/rock-scans.md)).** The blocks are single Poly Haven scans (`namaqualand_boulder_03`, two of the `rock_moss_set_01` rocks) and the scree is the moss sets' scanned stones where the procedural scree put its own, through the scan steps of [`rock_scan.py`](https://github.com/moritzbrantner/asset-tooling/blob/main/adapters/blender/rock_scan.py) (the input `scan`). Each is fitted to the bounds it shipped with, so its footprint, height and bury are unchanged. The scans' colour is divided by its mean and multiplied by mmorpg's rock palette, and their moss is not baked. The outcrops and the ledge stay sculpted: scanned slabs laid in courses read as heaps of plates. Every piece carries a moss mask in `COLOR_0`'s alpha and the descriptor's `surfaceDetail` (the `stone-rough` detail normal and Greyhaven moss) for render-engine's material moss (worldgen#212); the outcrops' and ledge's maps still carry their sculpt's moss.

## Pieces

Metres, +Y up, right-handed, origin on the ground at the centre of the footprint. Each key is `limestone-rocks.kit.<piece>`. The footprint includes the rubble at the foot.

| Piece | Footprint × height (m) | Triangles (LOD0 / lod1 / lod2 / lod3) | Collision |
| --- | --- | --- | --- |
| `outcrop-1` | 12.1 × 7.8 × 4.5 | 1,999 / 958 / 468 / 229 | `collisionMesh` |
| `outcrop-2` | 8.6 × 5.9 × 3.2 | 1,799 / 862 / 422 / 205 | `collisionMesh` |
| `ledge` | 12.0 × 5.8 × 1.8 | 1,799 / 862 / 421 / 205 | `collisionMesh` |
| `block-1` | 5.1 × 4.2 × 2.3 | 2,200 / 770 / 220 | `collisionMesh` |
| `block-2` | 3.1 × 2.9 × 1.5 | 1,500 / 524 / 150 | `collisionMesh` |
| `block-3` | 2.6 × 2.2 × 1.0 | 900 / 314 / 90 | `collisionMesh` |
| `scree-1` | 7.1 × 4.6 × 0.3 | 1,796 / 624 / 262 | none |
| `scree-2` | 4.3 × 2.9 × 0.2 | 1,096 / 378 / 189 | none |

- **Rocks** run below ground by `bury`, so they meet uneven terrain, and blend through gravel to grass at the foot. `collisionMesh` is a closed outward-wound mesh of 120 triangles that leaves the soft apron out, so a character can walk onto it: from the sculpt for the outcrops and the ledge, from the scan remeshed and decimated for the blocks (`rock_scan.py`'s `collision_mesh`).
- **[`collisionPieces`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/kit-standard.md#collision)** are convex solids on the rock as it is drawn, apron and loose stones included: 91 on `outcrop-1`, 40 on `outcrop-2`, 42 on the ledge, 27, 15 and 3 on the blocks. `convexPieces` in `build-limestone-rocks.ts` sets how finely each is cut.
- **Scree** is loose stones with nothing between them, so it lies on any terrain with no edge to hide. It's walk-on and declares `collision: "none"`.
- **Levels** end at 60 m and 180 m at the descriptor's 60° reference field of view (`LIMESTONE_LOD_DISTANCES`). The descriptor (the `limestone-rocks-descriptor` attachment on the first piece) has `lodSelection` and per-piece `lods`, in the format of the [nature bundle](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/greyhaven-nature-bundle.md#levels-of-detail).
- **Budget and chain (#1000).** The outcrops and the ledge stay within the art direction's rock budget of 2,000 triangles at LOD0: the bake carries the sculpt's strata and cracks into the normal map, and the cut keeps every loose stone of the rubble at 16 triangles (Part Triangles), so the foot stays. Their collision meshes come from the sculpt. They also ship `lod3` and the [kit LOD policy's](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/levels-of-detail.md#kit-lod-policy) measured `lodChain` (`LIMESTONE_LOD_CHAIN`: 48, 23.5 and 11.5 % of LOD0, ending at 60, 180 and 300 m, silhouettes 0.91 to 0.99) beside `lodPolicy`. The blocks and scree keep their two levels, because their small stones lose too much silhouette below lod2. outcrop-1 is 0.85 m wider than before: the old cut dropped a 30 cm stone at its foot.

**Materials and textures:** one opaque material, `limestone-rock`, on a 2048 px KTX2 atlas (colour, normal and a half-size roughness). Each piece's cell keeps a gutter. The kit costs 1 material, 12 MB of texture memory and a 7 MB download.

Every solid piece also declares `mossSites`, where the moss kit's `top-cap` lies on it ([moss](moss.md#where-the-hosts-take-moss-and-ivy-1135)).

## Edit

**The outcrops and the ledge are a graph ([#1308](https://github.com/moritzbrantner/asset-tooling/issues/1308)).** [`adapters/blender/limestone-rocks.workflow.json`](https://github.com/moritzbrantner/asset-tooling/blob/main/adapters/blender/limestone-rocks.workflow.json) is their only definition: seeds, sizes, lean, taper, bury, triangles and map sizes. To change one:

1. Open the file in [ProcGen Studio](https://github.com/moritzbrantner/procgen-studio)'s Geometry project (`--workflow <file>`), change the settings and run it.
2. Save the graph over the file, and open a pull request with it.
3. The merge builds the kit from the graph and publishes it as `limestone-rocks`, like any other source of the kit. `gh workflow run publish-releases.yml -f release=limestone-rocks` builds and publishes it again from `main`.

- **What the build runs:** the nodes `<piece>-baked` for `outcrop-1`, `outcrop-2` and `ledge`, with every node they read ([a saved graph](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/geometry-nodes.md#a-saved-graph)). A node added on the way runs too. Keep the IDs `<piece>`, `<piece>-simplified` and `<piece>-baked`: the kit takes the hull from the first and the layered trial's masks from the second.
- **Pack Atlas and Grade Stone** are for looking at the three pieces together in Studio. The kit packs and grades them with its scanned pieces, so changing those two nodes doesn't change the kit.
- A long thin rock needs a coarser `detail`, or the cut collapses its body.
- For another size or triangle count, also change `SHIPPED_FOOTPRINTS` and `SCULPTED` in the test below, and `OUTCROP_FITS` in the build script (the descriptor's `fit`).

The scanned pieces' tables are at the top of the recipe, their scans and members in `SCANNED` and `BOUNDS`. asset-tooling's `test/blender/limestone-rocks/limestone-rocks.test.ts` checks the bundle, footprints, scans, volumes, collision, LODs, moss mask and cost limit.

# Surface detail

![The eight maps lit from the upper left, tiled 2 × 2, over their normals](surface-detail.jpg)

Eight seamless normal maps that give stone, bark, ground, plaster and wood fine relief up close. They are made by formulas, without photographs.

| Map (`surface-detail.<map>`) | What it shows | One repeat covers |
| --- | --- | --- |
| `stone-coursed` | dressed stone: pecked tooling pits, faint claw marks, grit | 0.6 m |
| `stone-rough` | rough split stone: chips, broken fractures, grit | 0.8 m |
| `bark-broadleaf` | oak and beech: wavy fissures between ridges | 0.5 m |
| `bark-conifer` | pine and yew: flaking plates split by fissures | 0.5 m |
| `ground-soil-litter` | crumbs, clods and ragged litter | 0.75 m |
| `ground-gravel` | packed small pebbles in grit | 0.6 m |
| `plaster` | lime plaster or mortar: trowel marks, sand grain, hairline cracks | 0.6 m |
| `wood-planks` | sawn wood: grain, fibres, small checks | 0.4 m |

The descriptor `surface-detail.descriptor.json` has each map's size and recommended strength. The kits of asset-tooling write into their own descriptors which map their materials take, so the formulas are there, in [`src/surface-detail.ts`](https://github.com/moritzbrantner/asset-tooling/blob/main/src/surface-detail.ts), and the full guide is [`surface-detail.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/surface-detail.md).

- **Build:** `bun kits/surface-detail.ts`. It needs KTX-Software's `ktx`, but no Blender.
- **Release:** `surface-detail` in this repository, and a numbered copy of each build.

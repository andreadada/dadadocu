---
title: Recipe browser and inventory crafting
---

# Recipe browser and inventory crafting

:::caution[Experimental]
Virtual preview sessions, virtual crafting and auto crafting are opt-in. Keep them disabled on production servers until the release qualification explicitly promotes them. Physical crafting is the default.
:::

## Browse recipes

```text
/structory recipes <instanceUUID> [search]
```

The normal browser lists discovered recipes for a structure, with ingredient requirements and search. It requires `structory.cmd.use`, `structory.cmd.recipes` and privacy access. It does not consume items or guarantee that the current inventory can fund a recipe.

## Choose a crafting mode

| Mode | Behavior |
|---|---|
| Physical | Shared world slots; the existing default |
| Virtual preview | Private per-player slot displays; staging does not remove items |
| Virtual crafting | Supported item-only recipes commit against the player's inventory |
| Auto crafting | Select a supported recipe and allocate matching inventory stacks automatically |

Use the following flags only on a test template:

```yaml
options:
  virtual:
    enabled: true
    experimental-crafting: false
    experimental-auto-crafting: false
```

Set `experimental-crafting` or `experimental-auto-crafting` to true separately to test the corresponding mode. The aliases `crafting` and `auto-crafting` are also supported. Both crafting switches default to off.

Auto crafting uses the recipe browser; the player must be within eight blocks, authorized and in the same world. Unsupported recipes remain read-only. Economy, entities, arbitrary plugin callbacks and other unsupported inputs are not interchangeable with vanilla item recipes.

## Recovery

Inventory snapshots are revalidated before committing. Old GUI authorizations and previews are invalidated on lifecycle changes. Ambiguous interrupted transactions block further relevant operations until reviewed offline; they are not automatically rewarded again. Do not treat the journal as an exactly-once power-loss guarantee.

Return to [physical crafting](./options/crafting.md) for production use.

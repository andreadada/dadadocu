---
title: Storage
---

# Storage

Named inventories hold items for a placed structure, including generator output. Storage persists locally with the instance.

```yaml
options:
  storage:
    interaction:
      type: direct
      storage: output
    containers:
      output:
        type: inventory
        key: output
        max: 30
```

| Field | Meaning |
|---|---|
| `containers` | Named storage definitions |
| `type: inventory` | Internal item inventory |
| `key` | Logical destination used by other options |
| `max` | Item capacity limit |
| `interaction.type: direct` | Direct collection |
| `interaction.storage` | Container selected for interaction |

Collection transfers only what fits in the player's inventory; excess remains stored. Storage can also expose a protected output GUI. Respect the instance's privacy rules.

For generator output, match the destination key exactly. See [Generators](../generators.md).

:::caution[Recovery]
The inventory transaction journal records transfers, but vanilla player saves are not an ACID database. Ambiguous interrupted transfers require operator review; never replay a reward or edit a pending record on a live server. Back up your world and data together. See [Persistence](../persistence.md).
:::

---
title: Generators and resources
---

# Generators and resources

A generator produces configured output at intervals. A resource pool represents fuel, energy or any named balance. Storage holds produced items until an authorized player collects them.

## A fuel-powered generator

The following option fragment is based on the bundled Copper Generator. Add it under your structure template; it requires a valid layout and check block.

```yaml title="plugins/Structory/structures/generator.yml"
options:
  resources:
    fuel:
      capacity: 32000
      inputs:
        coal:
          type: material
          material: COAL
          units: 1600
          priority: 10
        other-fuel:
          type: fuel
          units: 200
          priority: 100
  generator:
    interval-ticks: 100
    resource: fuel
    resource-cost: 100
    outputs:
      copper:
        type: storage
        storage: output
        material: COPPER_INGOT
        amount: 1
  storage:
    interaction:
      type: direct
      storage: output
    containers:
      output:
        key: output
        type: inventory
        max: 30
```

At 20 TPS, 100 ticks is approximately five seconds. One coal adds 1,600 fuel units and a production cycle costs 100 units. With available capacity, one coal therefore funds 16 copper ingots. The container holds at most 30 items.

| Field | Meaning |
|---|---|
| `resources.<name>.capacity` | Maximum balance |
| `inputs.<name>.type` | `material` matches a specific item; `fuel` matches burnable items other than lava buckets |
| `units` | Configured units per accepted input item |
| `priority` | Input matching priority |
| `interval-ticks` | Time between production attempts |
| `resource` / `resource-cost` | Balance to debit and cost per cycle |
| `outputs.<name>.type` | `storage` or `drop` |
| `storage` | Destination container key for storage output |

Production respects available output space. Fuel debit is persisted before output is emitted; saturated writer queues can skip a cycle without debiting fuel.

## Test in-game

Start with the included Copper Generator example (`generator_1.yml`). Compare the bundled BlockDisplay JSON when upgrading customized models. Deposit a supported fuel item, check production, collect output with an empty hand and restart the test server to verify restoration. Connect [structure states](./options/states.md) to production, fuel and storage signals for useful player feedback.

:::caution[Production safety]
Generator, resource and storage operations are local to one server. Keep backups. Transaction recovery and server load validation remain part of the 26.3 qualification process; do not assume power-loss atomicity.
:::

See [storage](./options/storage.md), [persistence](./persistence.md) and [licensing](./license.md).

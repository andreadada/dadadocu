---
sidebar_position: 1
title: Options Overview
---

# Structure Options

Options live under a structure's `options:` section. They control what a structure does when it is created, used, crafted at or broken.

```yaml
my_altar:
  name: "My Altar"
  check-block: AMETHYST_BLOCK
  options:
    notify:
      message: "<aqua>Altar activated!"
    privacy:
      type: owneronly
  layout:
    levels:
      level0:
        level: 0
        type: STANDARD
        checkers:
          types:
            A: AMETHYST_BLOCK
          main:
            - "A"
```

## Choose an option

| Option | Purpose |
|---|---|
| [notify](./notifyoption.md) | Messages, titles and actionbars |
| [fireworks](./fireworkoption.md) | Fireworks on creation |
| [crafting](./crafting.md) | Physical recipes and slots |
| [virtual](../virtual-crafting.md) | Experimental private previews and inventory crafting |
| [generator / resources](../generators.md) | Timed production, fuel and resource balances |
| [storage](./storage.md) | Persistent named item containers |
| [privacy](./privacy.md) | Ownership and access control |
| [states](./states.md) | Named states, signals and effects |
| [particle](./particle/configuration.md) | Particles, sounds and scheduled effects |
| [blockdisplay](./blockdisplay.md) | JSON display models and animations |
| [command](./command.md) | Player or console commands |
| [crate](./crate.md) | Placeable structure items |
| [bag](./bag.md) | Structure blocks as inputs |
| [rebuild](./rebuild.md) | Rebuild steps on destruction |
| [validworlds](./validworld.md) | Allowed worlds |

All features are available in the unified distribution subject to the [server player-count policy](../license.md). Features marked experimental must be tested before production use.

For a first test, start with `notify` and a minimal `layout`. Add one option at a time so it's clear which part is causing a problem.

Not every option represents a continuously running feature. For example, an idle state plays when that state starts, while `particle.ambient.schedule: true` creates a repeated effect. See the [particle guide](./particle/configuration.md) for the difference.

---
title: Structory
---

# Structory

Build interactive multiblock machines, altars, generators and crafting stations on your Minecraft server. Define the shape, choose its behavior, and let players activate it in the world. No Java development is required.

:::info[Structory 26.4]
Structory is a unified plugin. All features are free for servers with up to 20 players online at the same time and remain available if the licensing service is unavailable. Larger servers need a valid license when verification is available. See [licensing](./license.md) for the exact behavior and [release notes](/structory-changelog) for what's new in 26.4, including legacy compatibility, crafting fixes and runtime self-tests.
:::

## Start here

| I want to… | Go to |
|---|---|
| Install or update the plugin | [Installation](./installation.md) |
| Create my first altar | [First structure](./create-a-structure.md) |
| Create a crafting recipe | [Recipes](./recipe/recipe.md) |
| Build a generator or machine | [Generators and resources](./generators.md) |
| Edit structures in-game | [Admin editor](./admin-gui.md) |
| Fix a problem | [Troubleshooting](./troubleshooting.md) |
| Test my server | [Runtime self-tests](./runtime-self-tests.md) |
| Integrate my own plugin | [Java API](./developer-api.md) |

## How it fits together

A **template** defines a layout and its options. When a player builds that layout and activates its check block, Structory creates an **instance**. Recipes define requirements and rewards; options add behaviors such as storage, production, privacy and visual effects.

```text
plugins/Structory/
  config.yml          Server settings and license
  messages.yml        Messages
  gui.yml             Menus
  structures/         Layouts and behavior
  recipes/            Ingredients and rewards
  customitem/         Saved items
  instances/          Default YAML instance data
  blockdisplay/       JSON visual models
```

## Recommended workflow

1. Install the plugin and start a test server.
2. Build the first structure or capture a layout using the in-game wizard.
3. Add one option or recipe at a time.
4. Run `/structory admin validate` and test as a normal player.
5. Back up your world and plugin data before deploying changes.

[Browse working examples](./examples.md) or explore the [option reference](./options/overview.md).

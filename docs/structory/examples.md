---
sidebar_position: 8
title: Example Configurations
---

# Example Configurations

These examples show the same structure schema used by Structory's bundled files. Save each structure under `plugins/Structory/structures/<name>.yml`.

## A simple message altar

```yaml
message_altar:
  name: "Message Altar"
  check-block: CAULDRON
  orientation: false
  options:
    notify:
      message: "<yellow>Message Altar activated!"
  layout:
    levels:
      level0:
        level: 0
        type: STANDARD
        checkers:
          types:
            C: CAULDRON
            X: STONE_BRICKS
          main:
            - "X*X"
            - "*C*"
            - "X*X"
```

Build four stone bricks at the corners, place the cauldron in the middle and activate the cauldron. `*` means that the position is ignored.

## A private altar

```yaml
private_altar:
  name: "Private Altar"
  check-block: AMETHYST_BLOCK
  orientation: false
  options:
    privacy:
      type: owneronly
    notify:
      actionbar: "<green>This altar belongs to you."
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

## Diamond Core Reactor

A full visual demo is bundled with Structory:

```text
plugins/Structory/structures/diamond_core_reactor.yml
plugins/Structory/blockdisplay/diamond_core.json
```

The example includes a symmetrical copper/deepslate base, lightning rods, a Beacon, a floating diamond core and two animated particle effects.

Its main configuration looks like this:

```yaml
options:
  blockdisplay:
    core:
      key: diamond_core
      offset: "0 1.35 0"
      direction: EAST
      animation:
        type: FLOAT_ROTATE
        interval: 1
        duration: 0
        rotation-speed: 2.0
        vertical-amplitude: 0.22
        vertical-speed: 0.12
```

The complete `layout` and both particle shapes are in the bundled YAML. See [Block Displays](./options/blockdisplay.md) to understand the JSON file and centered rotation.

## Copper Generator

The bundled `generator_1.yml` demonstrates fuel input, timed copper production, a 30-item output container, state feedback and a BlockDisplay model. See [Generators and resources](./generators.md) for a configurable example and [Storage](./options/storage.md) for recovery considerations.

## Before adapting an example

Rename the top-level structure key and its file, then test the base layout before adding complex effects. If you are updating a bundled example, existing files in your plugin folder are not overwritten automatically.

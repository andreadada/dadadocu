---
sidebar_position: 7
title: Nearby Entity Ingredient
---

# Nearby Entity Ingredient

The `entity` ingredient requires one or more entities near the structure.

Access is subject to the [server licensing policy](../../license.md).

## Basic example

```yaml
ingredients:
  nearby_zombie:
    type: entity
    amount: 1
    range: 5
    check:
      types:
        - ZOMBIE
```

## Fields

| Field | Type | Description |
|---|---|---|
| `check` | Entity checker | Defines which entities are valid. |
| `amount` | Number | Required number of matching entities. |
| `range` | Number | Search range around the structure. |
| `exclusive` | Boolean | If `true`, stricter matching behavior is used. |
| `consume` | Boolean | If `true`, matching entities may be consumed/removed depending on behavior. |

## Example: require two villagers nearby

```yaml
ingredients:
  villagers:
    type: entity
    amount: 2
    range: 8
    check:
      types:
        - VILLAGER
```

## More filters

The `check` section accepts [EntityChecker filters](../../premium/entitychecker.md), including type, display name, health, scoreboard tags and supported custom mob integrations. Use a small range and test consumption explicitly.

## Recommended use

Use this for rituals, summoning systems, or structures that require mobs nearby.

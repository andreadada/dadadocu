---
title: Structure states
---

# Structure states

States describe what a machine is doing and play visual or audio feedback. In 26.3, map lifecycle and option signals to your own named states.

```yaml
options:
  states:
    initial: needs-fuel
    events:
      generator-needs-resource:
        state: needs-fuel
      generator-running:
        state: producing
      generator-full:
        state: full
    definitions:
      needs-fuel:
        type: particle
        particle: CLOUD
        repeat-ticks: 100
      producing:
        repeat-ticks: 40
        effects:
          smoke:
            type: particle
            particle: FLAME
          hum:
            type: sound
            sound: BLOCK_FURNACE_FIRE_CRACKLE
      full:
        type: sound
        sound: BLOCK_NOTE_BLOCK_BASS
```

| Field | Meaning |
|---|---|
| `initial` | Starting state |
| `events` | Signal-to-state mappings |
| `definitions` | Named decorations or effect groups |
| `repeat-ticks` | Optional repeating effect interval |
| `hold` / `return-to` | Temporary duration and destination |
| `reenter` | Allow the state to play again on repeated signals |

Common signals include `idle`, `active`, `crafting`, `success`, `disabled`, `generator-running`, `generator-needs-resource`, `generator-full`, `generator-error`, `resource-fuel-added`, `resource-fuel-full` and `storage-collected`. Named resource signals depend on the resource key. An idle effect does not repeat unless configured to do so.

See [Particle and sound configuration](./particle/configuration.md) for decoration fields, and the [Java API](../developer-api.md) for addon-defined signals.

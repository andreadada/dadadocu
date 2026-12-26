---
title: Runtime self-tests
sidebar_position: 10
---

# Runtime self-tests

Use these commands as an operator or with the `structory.cmd.test` permission. Results appear in a paginated inventory GUI and are written to the server console.

| Command | Purpose |
|---|---|
| `/structory test` | Read-only checks of registered recipes, layouts, material adapters, schedulers, caches and detached inventory operations. |
| `/structory test full` | Run the standard checks plus live integration fixtures. In-game only. |
| `/structory test exit` | Leave an automatically created test world and return to the saved location. |

## Full mode

On a disposable Spigot, Paper or Purpur test server, join as an operator and run `/structory test full`. Structory creates an empty temporary world with a small spawn platform, saves your location and teleports you there.

The suite checks:

- loaded structure layouts that can be materialized safely;
- activation, cancellation and spatial registration;
- physical recipe slots, invalid ingredients and item despawn protection;
- sequential physical item consumption and particle animations;
- reward delivery, empty replay rejection and fixture cleanup.

After the report, relog or use `/structory test exit`. Structory restores your saved location and unloads and removes its owned temporary world. Recovery records survive a restart; the normal world spawn is used if the original world is unavailable.

Do not modify, reload or stop the test world while the tests are running. World creation can take a few seconds. A failed cleanup is logged; the recovery record is retained. The plugin never automatically deletes a manually supplied `structory_test` world.

### Folia

Dynamic test-world creation and deletion are not supported on Folia. Preload a disposable world named `structory_test`, enter an empty area of that world, and run `/structory test full`. Leave and manage that world manually.

## Reading the report

- **PASS:** the specific assertion completed successfully.
- **WARN:** a capability is unavailable, the configuration is customized, or the coverage is incomplete.
- **ERROR:** a check failed, threw an exception, or timed out.

Only one suite runs at a time. Full mode is not a certification of every recipe or external integration: it does not debit a real player's inventory/XP or run custom result commands. Use additional gameplay, multi-client and restart tests for those cases.

See [Troubleshooting](./troubleshooting.md) and [Commands](./commands/commands.md).

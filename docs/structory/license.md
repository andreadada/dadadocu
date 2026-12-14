---
title: Free access and licensing
---

# Free access and licensing

Starting with 26.3, the former Premium edition is the active unified distribution. You do not need a license to use its features on a small server. The separate legacy Free edition is frozen.

## When is a license required?

| Server condition | Access |
|---|---|
| 0–20 simultaneous players | All features, without a key |
| 21 or more players, valid verified key | All features |
| 21 or more players, healthy service and no valid key | Basic functionality; advanced gameplay pauses |
| Licensing service unavailable or verification pending/stale | All features at any player count |

The count is the number of players connected to this Minecraft server, not the configured slot limit or total registered users. Minecraft's `online-mode=false` is supported and is not itself a license failure.

## Add a key

Obtain a Structory license through the official distribution/support channel. Set the environment variable `STRUCTORY_LICENSE_KEY` (preferred), or edit `plugins/Structory/config.yml`:

```yaml title="plugins/Structory/config.yml"
license:
  key: "INSERT KEY"
```

Replace the placeholder only if you own a key. Restart or reload after changing it. Never publish your key or include it in support logs.

```text
/structory license
```

The command shows the player count, verification status and entitlement, not the key. It uses `structory.cmd.admin.performance`.

## What happens at player 21?

No one is kicked. If verification is reachable and confirms no valid entitlement, new advanced crafting, generators, storage operations, state effects, animations and other restricted activity pause. Existing structures, saved inventories, ownership and protections remain intact. Accepted transactions finish safely; persistence and normal administration continue. Basic vanilla physical crafting and basic layouts can continue; mixed advanced templates pause as a unit.

When the count returns to 20 or below, a valid key is confirmed, or the service becomes unavailable, advanced features resume automatically. Missed production cycles are not replayed.

:::note[Offline operation]
A network outage is not an invalid license. The plugin does not block a gameplay tick waiting for verification. A fresh negative result from a reachable service can reapply the player limit after connectivity returns. The server does not send player data or a server fingerprint to the verifier.
:::

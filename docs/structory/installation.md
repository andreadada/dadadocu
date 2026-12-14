---
title: Installation and updates
---

# Installation and updates

## Requirements

Use a compatible Minecraft server build (Spigot, Paper or Folia) and the Java runtime required by that server. 26.3 includes Minecraft 26.1–26.3 adapters. Automated native server tests passed on Paper, Folia and Spigot 26.3 and Paper 1.19.4; the exact candidate JARs passed the Spigot 26.3 release preflight. This does not guarantee every possible server configuration or indicate that a stable JAR has been published. Check the [release notes](/structory-changelog) before choosing a build.

Vanilla recipes need no optional item or economy plugins. Install Vault and an economy provider, CoinsEngine, CraftEngine, Nexo, Oraxen, ItemsAdder, MMOItems, EcoItems or ExecutableItems only when your configuration uses them.

## Install

1. Stop the server and download the appropriate Structory JAR from its official distribution channel.
2. Put one Structory JAR in the server's `plugins/` directory.
3. Start the server and check the console for successful plugin initialization.
4. Open `plugins/Structory/` and inspect the generated example files.
5. Run `/structory admin validate`, then follow [Create your first structure](./create-a-structure.md).

No license is required for up to 20 simultaneous players. [See the licensing rules](./license.md).

## Update from 26.2 or the legacy Free edition

:::caution[Back up before replacing the JAR]
Stop the server and back up the entire Structory data directory, your world and any external instance database. Do not run Free and the unified distribution together: both use the same plugin name.
:::

Replace the JAR, restart, and read migration messages. Existing custom files are preserved where possible. Bundled examples and models are copied when missing; compare your customized files against the updated originals before replacing anything. Check instance counts, recipes, ownership and displays on a test server.

If you used multi-server synchronization, migrate each server to independent local persistence before deployment. Live replication was removed in 26.3. See [Persistence and backups](./persistence.md).

Use a full restart for JAR upgrades. `/structory reload` is for configuration work, not replacing plugin code.

## Next steps

- [First structure](./create-a-structure.md)
- [Server configuration](./configuration.md)
- [Troubleshooting](./troubleshooting.md)

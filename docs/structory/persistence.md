---
sidebar_position: 10
title: Persistence and Backups
---

# Persistence and Backups

Structory keeps track of each structure built by players: its UUID, world, position and configuration state. The default backend is **YAML**, just like earlier versions. SQL is experimental and opt-in in 26.3; use YAML for the default production workflow.

All settings below go in `plugins/Structory/config.yml`.

## Stay on YAML

```yaml
persistence:
  backend: yaml
```

Instances are stored in `plugins/Structory/instances/`. This is the simplest choice for a single server. Back up the entire Structory data folder and the world together.

## Use SQLite

```yaml
persistence:
  backend: sqlite
  import_yaml_on_empty: true
  mirror_yaml: true
  sql:
    sqlite:
      file: data/structory.db
```

SQLite runs without a separate database server. The configured file must stay inside the Structory data directory.

When a new SQL store is empty, `import_yaml_on_empty` can copy existing YAML instances into it. `mirror_yaml` writes a YAML copy after successful SQL writes, helping with recovery. Neither setting is a replacement for backups.

## Use MariaDB

```yaml
persistence:
  backend: mariadb
  import_yaml_on_empty: true
  mirror_yaml: true
  sql:
    table_prefix: structory
    pool_size: 4
    connection_timeout_ms: 5000
    mariadb:
      host: 127.0.0.1
      port: 3306
      database: structory
      username: structory
      password: "change-me"
```

Create the database and account first, give them appropriate permissions and keep credentials private. You can also use `persistence.sql.jdbc_url` for an explicit JDBC connection string.

## Moving from YAML to SQL

1. Shut down the server and back up `plugins/Structory/` and the world.
2. Select `sqlite` or `mariadb` and configure the connection.
3. Leave `import_yaml_on_empty: true` for the first launch.
4. Start the server and verify the selected backend and number of instances in the console.
5. Check a few existing structures, then take a second backup.

Automatic import happens **only when the SQL store is empty**. Don't repeatedly wipe the database to re-run an import. When reverting to YAML, restore matching data and world backups instead of blindly switching backends.

## Multiple servers with MariaDB

Live cross-server replication was removed in 26.3. Give every Minecraft server its own database or table prefix. Never share instance tables between concurrently running servers. Back up the existing database and each world before migrating from a 26.2 cluster. Reconcile ownership and instance data offline before starting independent servers.

## Interrupted inventory operations

Storage collection, virtual/auto crafting and resource operations use transaction records to detect ambiguous interrupted changes. Matching recovered snapshots can be classified without replaying rewards. Mixed states or malformed pending records require operator review; keep the server offline, back up player and Structory data, compare actual balances and inventories with the pending record, reconcile once and archive the reviewed transaction using the matching release's recovery tooling. Do not delete the journal to force the operation through.

:::warning
A journal does not make Minecraft player data ACID or guarantee exactly-once behavior on power loss. Test restore procedures and keep consistent world, plugin and database backups.
:::

## Upgrade safety

Structory includes versioned migrations for `config.yml`, `gui.yml` and `messages.yml`. They preserve existing values where possible and create migration backups when changes are needed.

Don't edit `schema-versions.yml` manually. If startup fails during an upgrade, stop the server, read the specific error and restore the backup rather than repeatedly reloading.

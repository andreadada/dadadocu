---
title: Java API
---

# Java API

For plugin developers integrating with Structory. The public entry points are `me.mrbast.structory.api.StructoryAPI` and `StructoryPremiumAPI`. The latter retains its original name for compatibility with the unified distribution.

## Setup

Compile against the exact Structory JAR you target, using a local Maven/Gradle dependency with provided/compile-only scope. Do not shade Structory or its internals into your addon. No public Maven repository coordinates are assumed here. For Maven, install the exact downloaded JAR into your local repository with coordinates chosen for your own build:

```bash
mvn install:install-file -Dfile=Structory.jar -DgroupId=local.structory -DartifactId=structory -Dversion=local-build -Dpackaging=jar
```

```xml title="pom.xml"
<dependency>
  <groupId>local.structory</groupId>
  <artifactId>structory</artifactId>
  <version>local-build</version>
  <scope>provided</scope>
</dependency>
```

For Gradle, copy the JAR into your project's `libs` directory and declare:

```groovy title="build.gradle"
dependencies {
    compileOnly files('libs/Structory.jar')
}
```

These are local dependency examples, not official published coordinates. Use distinct local versions for distinct target JARs. Your addon also needs the server API as a compile-only dependency.

```yaml title="plugin.yml"
name: MyStructoryAddon
main: example.MyStructoryAddon
version: 1.0.0
depend: [Structory]
```

Use `softdepend: [Structory]` instead for optional integrations and check that the plugin is installed and enabled before loading integration classes.

## Read structures and instances

```java
import me.mrbast.structory.api.StructoryAPI;
import java.util.UUID;

// After Structory enables:
var templates = StructoryAPI.structures();
var placed = StructoryAPI.instances();
var template = StructoryAPI.structure("copper_generator");
var instance = StructoryAPI.instance(UUID.fromString(instanceId));
```

| Method | Return |
|---|---|
| `structures()` | Read-only collection snapshot of templates |
| `structure(String)`, `structure(NamespacedKey)` | Optional template |
| `instances()` | Read-only collection snapshot of placed instances |
| `instance(UUID)` | Optional placed instance |
| `plugin()` | Bound Structory plugin |

Collection snapshots do not imply deep immutability of the contained objects. Avoid mutating internal managers or holding instance references across reloads.

## Events and addon lifecycle

Register methods annotated with `@StructureEventHandler` using `StructoryAPI.subscribe(listener)`. Unsubscribe the same object during addon disable. For managed integration lifecycles, implement `StructoryAddon` and use `registerAddon(addon)` / `unregisterAddon(id)`. Use the exact annotations and addon interface shipped in your target JAR.

| Method | Purpose |
|---|---|
| `subscribe(Object)` / `unsubscribe(Object)` | Listener lifecycle |
| `registerAddon(StructoryAddon)` | Register managed addon |
| `unregisterAddon(String)` | Unregister by ID |
| `addon(String)`, `addons()`, `addonIds()` | Query registered addons |
| `callEvent(StructureEvent)` | Dispatch a Structory event |

Representative event types include `AltarCreateEvent`, `PlayerInteractStructureEvent`, `PlayerCraftStructureEvent`, `PlayerPreBreakStructureEvent` and `PlayerBreakStructureEvent` in the Structory event package. This is Structory's event bus, not Bukkit's default listener registration. Do not call internal bind/shutdown lifecycle methods.

## Entitlement and Folia

```java
import me.mrbast.structory.api.StructoryPremiumAPI;

if (!StructoryPremiumAPI.premiumFeaturesAvailable()) {
    return; // Do not admit new restricted addon work.
}
boolean folia = StructoryAPI.isFolia();
var scheduler = StructoryAPI.schedulerSnapshot();
```

The entitlement can change at runtime. Check before new restricted work and suspend recurring advanced operations without destroying saved data. Do not cache it permanently or use an addon to bypass the restriction. Finish already-accepted transactions safely.

Use the owning entity/region scheduler for world, entity and inventory access on Folia; use appropriate main-thread scheduling on traditional Bukkit servers. Read-only diagnostics do not grant permission to access world state from arbitrary threads.

## Item integrations

Implement `StructoryItemAdapter` to integrate a custom item provider.

| Adapter method | Contract |
|---|---|
| `id()` | Stable, unique ID (defaults to class name) |
| `getDeterministicItem(ItemStack)` | Return matching deterministic item or null for unsupported items |
| `hook(Structory)` | Register parser aliases or other hooks |
| `unhook(Structory)` | Clean up resources on removal |

Register with `StructoryPremiumAPI.registerItemAdapter(adapter)`, remove with `unregisterItemAdapter(id)`, and inspect `externalItemAdapters()`, `dependencyCapabilities()` and `dependencyLoaderIds()`. Duplicate IDs are rejected; use a unique lowercase identifier.

## State signals

```java
StructoryPremiumAPI.registerStates("my-addon-ready");

StructoryAPI.instance(instanceUuid).ifPresent(instance -> {
    if (StructoryPremiumAPI.premiumFeaturesAvailable()) {
        StructoryPremiumAPI.signalState(instance, "my-addon-ready");
    }
});
```

Invoke from the appropriate owning region. A template maps the signal to a local state using [states](./options/states.md). `currentState(instance)` reads its current state.

## Advanced extension points

The implementation also exposes generator output and resource input registries (`GeneratorOutputRegistry`, `ResourceInputRegistry`). Their factories parse DadaConfig sections and return optional output strategies or item predicates. These are lower-level extension points; do not assume the same stability as the public facades. Inspect the exact target artifact before integrating.

Test reload, disable, privacy, missing dependencies and entitlement transitions on each server platform you support.

---
title: Java API
---

# Java API

Use the Java API to integrate your plugin with Structory.

Structory is closed source. You do not need access to its source repository: compile your addon against the distributed Structory JAR. The API classes are available in the `me.mrbast.structory.api` package.

## Setup

Download the Structory JAR for the version you want to support. Add it as a `provided` (Maven) or `compileOnly` (Gradle) dependency. Do not bundle the JAR in your addon.

### Maven

Install your downloaded JAR into your local Maven repository:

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

### Gradle

Copy the JAR into your project's `libs` directory:

```groovy title="build.gradle"
dependencies {
    compileOnly files('libs/Structory.jar')
}
```

The Maven coordinates above are local examples, not a public Maven repository. Use a distinct version for each target JAR. Add your Minecraft server API as a compile-only dependency too.

### Plugin dependency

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

Register methods annotated with `@StructureEventHandler` using `StructoryAPI.subscribe(listener)`. Unsubscribe the same object during addon disable. For managed integration lifecycles, implement `StructoryAddon` and use `registerAddon(addon)` / `unregisterAddon(id)`. Import the annotation and addon interface from your target JAR using your IDE.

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

The entitlement can change at runtime. Check before new restricted work and suspend recurring advanced operations without destroying saved data. Do not cache the result permanently. Finish already-accepted transactions safely.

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

## Compatibility

Test against the Structory and Minecraft versions your addon supports. Use the documented API methods rather than internal classes, which may change between releases.

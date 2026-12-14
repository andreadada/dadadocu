---
title: Privacy and ownership
---

# Privacy and ownership

Privacy controls who can use an instance. Configure a default per structure and manage individual instances in the admin editor.

```yaml
options:
  privacy:
    type: owneronly
```

| Mode | Access |
|---|---|
| `allow` | Everyone; default, also accepts legacy `AllowAll` |
| `public` | Public interaction; protected events retain owner restrictions |
| `owneronly` | Owner only |

## Change an existing instance

Open `/structory admin instances`, select the instance, then **Instance Values > Privacy > Type**. Save the draft; reload if needed. For a live change, use:

```text
/structory option privacy set <instanceUUID> <allow|public|owneronly> [ownerUUID]
```

Requires `structory.cmd.option.privacy.set`. Existing owners are retained unless explicitly replaced. A player can become the fallback owner if none exists; the console must specify a valid owner UUID when restricting an ownerless instance.

Legacy public owner-transfer commands remain supported:

```text
/structory option privacy edit public owner <instanceUUID> <player>
/structory option privacy edit public owneruuid <instanceUUID> <playerUUID>
```

Use the admin instance browser to find the UUID regardless of persistence backend. Test with both an owner and a visitor. License restrictions do not remove ownership or protection.

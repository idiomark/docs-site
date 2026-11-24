---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Facebook-Adapter für die Idiomark-Extraktion. Ruft Beiträge und Kommentare über die Graph API ab.

## Authentifizierung

Erfordert einen OAuth-Access-Token mit den entsprechenden Berechtigungen.

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## Lizenz

BUSL 1.1

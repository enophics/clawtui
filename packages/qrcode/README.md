# @clawtui/qrcode

QR code encoder and renderable for ClawTUI.

```ts
import { createCliRenderer } from "@clawtui/core"
import { QRCodeRenderable } from "@clawtui/qrcode"

const renderer = await createCliRenderer()
renderer.root.add(
  new QRCodeRenderable(renderer, {
    content: "https://github.com/enophics/clawtui",
    quietZone: 4,
    scale: 2,
  }),
)
```

React JSX support is registered explicitly:

```tsx
import { registerQRCode } from "@clawtui/qrcode/react"

registerQRCode()
```

Solid JSX support is registered explicitly:

```tsx
import { registerQRCode } from "@clawtui/qrcode/solid"

registerQRCode()
```

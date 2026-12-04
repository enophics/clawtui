import { extend } from "@clawtui/solid/components"
import { QRCodeRenderable } from "./renderables/QRCode.js"

declare module "@clawtui/solid" {
  interface ClawTUIComponents {
    qr_code: typeof QRCodeRenderable
  }
}

export function registerQRCode(): void {
  extend({ qr_code: QRCodeRenderable })
}

export * from "./index.js"

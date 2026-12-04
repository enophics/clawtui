import { extend } from "@clawtui/react"
import { QRCodeRenderable } from "./renderables/QRCode.js"

declare module "@clawtui/react" {
  interface ClawTUIComponents {
    "qr-code": typeof QRCodeRenderable
  }
}

export function registerQRCode(): void {
  extend({ "qr-code": QRCodeRenderable })
}

export * from "./index.js"

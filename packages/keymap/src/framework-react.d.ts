// Declaration-build shim: tsconfig.build maps @clawtui/react here so keymap
// can emit d.ts for its React entrypoint without importing framework sources.
import type { CliRenderer } from "@clawtui/core"

export function useRenderer(): CliRenderer

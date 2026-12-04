// Declaration-build shim: tsconfig.build maps @clawtui/solid here so keymap
// can emit d.ts for its Solid entrypoint without importing framework sources.
import type { CliRenderer } from "@clawtui/core"

export function useRenderer(): CliRenderer

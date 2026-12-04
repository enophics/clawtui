import type { RuntimeModuleEntry } from "@clawtui/core/runtime-plugin"
import * as threeRuntime from "@clawtui/three"

export const runtimeModules = {
  "@clawtui/three": threeRuntime,
} satisfies Record<string, RuntimeModuleEntry>

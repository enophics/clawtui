import { runtimeModules as threeRuntimeModules } from "@clawtui/three/runtime-modules"
import { ensureRuntimePluginSupport } from "@clawtui/solid/runtime-plugin-support/configure"

ensureRuntimePluginSupport({
  additional: threeRuntimeModules,
})

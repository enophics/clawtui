import type { RuntimeModuleEntry, RuntimeModuleExports } from "@clawtui/core/runtime-plugin"
import * as keymap from "@clawtui/keymap"
import * as keymapExtras from "@clawtui/keymap/extras"
import * as keymapGraphExtra from "@clawtui/keymap/extras/graph"
import * as keymapAddons from "@clawtui/keymap/addons"
import * as keymapClawTuiAddons from "@clawtui/keymap/addons/clawtui"
import * as keymapHtml from "@clawtui/keymap/html"
import * as keymapClawTui from "@clawtui/keymap/clawtui"

const loadKeymapReact = async (): Promise<RuntimeModuleExports> => {
  return (await import("@clawtui/keymap/react")) as RuntimeModuleExports
}

const loadKeymapSolid = async (): Promise<RuntimeModuleExports> => {
  return (await import("@clawtui/keymap/solid")) as RuntimeModuleExports
}

export const runtimeModules = {
  "@clawtui/keymap": keymap,
  "@clawtui/keymap/extras": keymapExtras,
  "@clawtui/keymap/extras/graph": keymapGraphExtra,
  "@clawtui/keymap/addons": keymapAddons,
  "@clawtui/keymap/addons/clawtui": keymapClawTuiAddons,
  "@clawtui/keymap/html": keymapHtml,
  "@clawtui/keymap/clawtui": keymapClawTui,
  "@clawtui/keymap/react": loadKeymapReact,
  "@clawtui/keymap/solid": loadKeymapSolid,
} satisfies Record<string, RuntimeModuleEntry>

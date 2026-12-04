import { expect, test } from "bun:test"

import { documentedSymbols } from "./api-index-symbols"

const source = `
## Entry point index

| Package entry point | Runtime | Canonical documentation |
| --- | --- | --- |
| \`@clawtui/core\` | Bun | [Renderer](/docs/core-concepts/renderer) |

## \`@clawtui/core\`

### Renderer

| Area | Symbols | Class | Canonical documentation |
| --- | --- | --- | --- |
| Renderer | \`CliRenderer\`, \`createCliRenderer()\` | Supported | [Renderer](/docs/core-concepts/renderer#setup) |
| Leak | All runtime values from \`@clawtui/react\` | Implementation | [Renderer](/docs/core-concepts/renderer) |
| Union | \`A \\| B\` | Supported | [Types](/docs/types) |

## Other \`@clawtui/core\` entry points

### Testing

\`@clawtui/core/testing\` works in Bun and Node.js.

| Area | Symbols | Class | Canonical documentation |
| --- | --- | --- | --- |
| Setup | \`createTestRenderer\` | Supported | [Testing](/docs/core-concepts/testing) |

### Yoga

\`@clawtui/core/yoga\` works everywhere. See [Yoga API](/docs/reference/yoga).

| Purpose | Symbols | Class |
| --- | --- | --- |
| Objects | \`Node\` | Advanced |

### Runtime plugin support

| Package entry point | Symbols | Class | Canonical documentation |
| --- | --- | --- | --- |
| \`@clawtui/core/runtime-plugin\` | \`createRuntimePlugin\` | Advanced | [Runtime modules](/docs/extend/runtime-plugins) |

## \`clawtui.h\`

The npm API and the C ABI are separate surfaces. See [C](/docs/native/c).

| Area | Symbols | Canonical documentation |
| --- | --- | --- |
| Contexts | \`ot_context_create\`, \`OT_OK\` | [Resources](/docs/native/resources#contexts) |
`

test("documented symbols take their module from the section or the row and their page from the row", () => {
  expect(documentedSymbols(source)).toEqual([
    { module: "@clawtui/core", name: "CliRenderer", page: "/docs/core-concepts/renderer" },
    { module: "@clawtui/core", name: "createCliRenderer", page: "/docs/core-concepts/renderer" },
    { module: "@clawtui/core/testing", name: "createTestRenderer", page: "/docs/core-concepts/testing" },
    { module: "@clawtui/core/yoga", name: "Node", page: "/docs/reference/yoga" },
    { module: "@clawtui/core/runtime-plugin", name: "createRuntimePlugin", page: "/docs/extend/runtime-plugins" },
    { module: "clawtui.h", name: "ot_context_create", page: "/docs/native/resources" },
    { module: "clawtui.h", name: "OT_OK", page: "/docs/native/resources" },
  ])
})

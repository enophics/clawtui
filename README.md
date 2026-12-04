<p align="center">
  <a href="https://github.com/enophics/clawtui">
    <img alt="ClawTUI logo" src="https://clawtui.com/clawtui-logo-auto.svg" width="270" />
  </a>
</p>

<div align="center">
    <a href="https://www.npmjs.com/package/@clawtui/core"><img alt="npm version" src="https://img.shields.io/npm/v/@clawtui/core?style=flat-square" /></a>
    <a href="https://github.com/enophics/clawtui/actions/workflows/build-core.yml"><img alt="Core build status" src="https://img.shields.io/github/actions/workflow/status/enophics/clawtui/build-core.yml?style=flat-square&branch=main" /></a>
    <a href="https://claw.sc"><picture><source media="(prefers-color-scheme: dark)" srcset="https://claw.sc/brand/badges/claw-built-with-g-dark-20.svg"><img alt="Built with Claw" src="https://claw.sc/brand/badges/claw-built-with-g-light-20.svg" height="20" /></picture></a>
</div>

ClawTUI is a library to build terminal user interfaces.

- It is written in Zig, with a C API.
- You write Rust, TypeScript, React, or Solid.
- You arrange boxes and text with flexbox.
- You add selects, inputs, and scroll boxes with keyboard and mouse controls.
- You can play videos and sounds, show images, and render 3D graphics.

Claw uses ClawTUI in production for millions of users.

[Website](https://github.com/enophics/clawtui) | [Documentation](https://clawtui.com/docs) | [Packages](https://clawtui.com/packages)

## Packages

- [`@clawtui/core`](packages/core) - Native terminal UI library with TypeScript bindings.
- [`@clawtui/react`](packages/react) - React renderer for building terminal user interfaces with ClawTUI Core.
- [`@clawtui/solid`](packages/solid) - Solid renderer for building terminal user interfaces with ClawTUI Core.
- [`@clawtui/keymap`](packages/keymap) - Key binding and command routing library for terminal and browser applications.
- [`@clawtui/qrcode`](packages/qrcode) - QR code encoder and renderable with React and Solid surfaces.
- [`@clawtui/three`](packages/three) - Three.js WebGPU renderer for ClawTUI.
- [`@clawtui/ssh`](packages/ssh) - SSH server integration for ClawTUI applications.
- [`packages/rust`](packages/rust) - Rust crates: a terminal UI framework on the native renderer, its C ABI bindings,
  and SSH serving. Depend on them through Git at a release tag and link that release's native archive; see the
  [Rust guide](https://clawtui.com/docs/bindings/rust).

**Private packages**

- [`@clawtui/native`](packages/native) - Private workspace with the Zig implementation, native tests, and benchmarks.
- [`@clawtui/examples`](packages/examples) - Private workspace with example applications and a standalone examples executable.
- [`@clawtui/web`](packages/web) - Private workspace with the documentation website and the AI agent skill.

## AI agent skill

Install the ClawTUI documentation as a skill for your AI coding assistant with [`npx skills`](https://skills.sh):

```bash
npx skills add https://github.com/enophics/clawtui --skill clawtui
```

Add `-g` to install the skill globally. The skill matches the latest release, and `npx skills update` moves it to each
new release. Install from `https://clawtui.com/docs/next` to follow the main branch. A skill installed with
`npx skills add enophics/clawtui` follows the main branch; run the command above to switch it to releases.

## Development

Development requires Bun 1.4.1 or later and Zig 0.17.1.

See [AGENTS.md](AGENTS.md) for engineering, tooling, and verification conventions.

```bash
bun install
```

Run package scripts from their package directory. Run `bun run build` from the repository root after you change
native code or cross-package build outputs. Ordinary TypeScript changes do not require a root build.

Run repository tests and static checks from the repository root:

```bash
bun run test
bun run fmt:check
bun run lint
```

To link the source packages into a Bun-managed project, install that project's dependencies, then run
`./scripts/link-clawtui-dev.sh /path/to/project` from the repository root. Add `--react` or `--solid` when needed.

## Contributing

ClawTUI is open for contributions.

## License

ClawTUI is licensed under the [MIT License](LICENSE).

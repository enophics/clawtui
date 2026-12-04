# clawtui

A terminal UI framework for Rust, built on [ClawTUI](https://github.com/enophics/clawtui)'s
native renderer, without JavaScript: widgets, an event loop, focus, keyboard
and mouse input, timers, and a test harness that needs no terminal.

```sh
cargo add clawtui
```

The crate is published as `clawtui` from the first release after 0.9.5;
versions 0.9.4 and 0.9.5 were published as `enophics-clawtui`.

The crate links ClawTUI's native library but does not build it. Download
`clawtui-native-v<version>-<platform>.zip` from the
[GitHub release](https://github.com/enophics/clawtui/releases) with the same
version as the crate, extract it into a directory of its own, and set
`CLAWTUI_LIB_DIR` to that directory's absolute path.
[Install, link, and ship](https://clawtui.com/docs/bindings/rust/install)
covers the platforms, features, static and shared linking, and the license
notices to ship. The guide is [Rust](https://clawtui.com/docs/bindings/rust).

The crate is MIT-licensed. The native library includes FFmpeg, licensed under
LGPL-2.1-or-later; see
[`clawtui-sys`](https://crates.io/crates/clawtui-sys).

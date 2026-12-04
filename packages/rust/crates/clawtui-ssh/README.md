# clawtui-ssh

Serve [ClawTUI](https://github.com/enophics/clawtui) apps over SSH, one app per session. Each
session runs its app on a thread of its own, with input, output, and window
size from the SSH channel.

```sh
cargo add clawtui-ssh
cargo add clawtui
```

Like `clawtui`, this crate needs ClawTUI's native library: see
[Install, link, and ship](https://clawtui.com/docs/bindings/rust/install). The
guide is [Serve over SSH](https://clawtui.com/docs/bindings/rust/ssh).

MIT-licensed.

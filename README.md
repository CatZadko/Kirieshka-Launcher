<p align="center"><img src="apps/app-frontend/src/kirieshka/icon.png" width="104" alt="Kirieshka logo"></p>
<h1 align="center">Kirieshka Launcher</h1>
<p align="center">An independent Minecraft launcher based on Modrinth App / Theseus.</p>

> **Development preview (alpha).** Not an official Modrinth product. No stable installer or independent automatic updater yet.

## About

Kirieshka combines the original Theseus runtime with a redesigned Liquid Glass interface, a blue accent, custom backgrounds and a compact sidebar. The project aims to preserve Minecraft installation, instance management, loader support, Java management, account sign-in, content discovery, pack import, downloads and logs while removing advertising, paid hosting promotions, social integration and optional telemetry. These goals are not a guarantee of feature completeness: a full regression and network audit is pending.

## Build on Windows

Prerequisites: Git, Node.js and the pnpm version specified in `package.json`, Rust (repository toolchain), JDK 21, Visual Studio C++ Build Tools, Windows SDK and WebView2.

```powershell
pnpm.cmd install --frozen-lockfile
```

Configure authorized development environment variables following the [upstream development guide](https://docs.modrinth.com/contributing/theseus/). Do not commit local `.env` files or authentication tokens. A separate OAuth registration may be required.

```powershell
$env:CARGO_TARGET_DIR = "$env:USERPROFILE\kt"
pnpm.cmd --filter=@modrinth/app exec tauri dev --features export-app-events --no-watch
```

Build a standalone release executable (no installer):

```powershell
pnpm.cmd --filter=@modrinth/app exec tauri build --no-bundle
```

## Project structure

- `apps/app-frontend` — Vue / TypeScript desktop interface.
- `apps/app` — Rust / Tauri desktop integration.
- `packages/app-lib` — Theseus game runtime.
- `packages/ui` — shared Vue components.
- `KIRIESHKA_UPSTREAM.txt` — exact upstream base commit.

## Status and attribution

Kirieshka is an experimental independent fork of [modrinth/code](https://github.com/modrinth/code), not affiliated with or endorsed by Modrinth. See `DEVELOPMENT_STATUS.md` for current limitations and `README.upstream.md` for original repository information. Upstream CI workflows are disabled in this publication copy pending independent review.

Modrinth App is GPL-3.0-only. This monorepo contains components under other applicable licenses; consult the original `COPYING.md` and each package's license files. Original copyright notices and license files are retained. The Kirieshka modifications to GPL-covered components are distributed under their applicable GPL terms. Modrinth branding rights are not granted by the source code license. Remaining upstream branding and asset use require review before distributing a release.

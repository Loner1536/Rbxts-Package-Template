# Roblox-TS Package Template

Start a Roblox-TS package with a dedicated Roblox Studio place, live sync through Rojo, UI previews, tests, and a benchmark entry point.

## Setup

1. On GitHub, select **Use this template** and clone the new repository.
2. Install Bun and Rokit and make sure both are on your PATH.
3. From the repository root, run the following commands.

   ```sh
   bun run setup my-package
   bun run build
   ```

   Replace `my-package` with the unscoped package name you want. Setup configures `@rbxts/my-package`, installs the tools and dependencies, and links the package into `place/`. Open `place/release.rbxlx` in Studio and press Play. The client prints a message when it imports the package.

## Layout

| Directory | Purpose |
| --- | --- |
| `src/` | Package source and public exports in `src/index.ts` |
| `place/` | Studio test place with a client, server, shared code, and UI stories |
| `tests/` | Bun tests with a starter package-entry smoke test |
| `bench/` | Benchmark entry point for your own workloads |
| `scripts/` | Setup and development watcher |

## Commands

| Command | What it does |
| --- | --- |
| `bun run compile` | Compiles the package with Rotor first, then compiles the place against the updated package. |
| `bun run build` | Compiles both and writes `place/release.rbxlx`. |
| `bun run dev` | Watches both source trees, rebuilds in order, and serves the place through Rojo. Connect to it with the Studio Rojo plugin. |
| `bun run ui` | Compiles both and opens the place's UI stories in roblox-ui-renderer. |
| `bun run test` | Runs the Bun tests. Use the place to exercise code that needs Roblox APIs. |
| `bun run bench` | Runs `bench/index.ts`. Add workloads there when you have an API to measure. |

The place imports the package via its `@rbxts/` name. Bun links the local checkout for compilation, and Rojo mounts the compiled package directly at that same import path so edits are visible during live sync. Run `bun run build` again whenever you want to update the saved place file.

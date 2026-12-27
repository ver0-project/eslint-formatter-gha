# Project Overview

## Purpose

@ver0/eslint-formatter-gha is an ESLint formatter designed specifically for GitHub Actions environments. It converts
ESLint linting results into GitHub Actions annotations, providing inline feedback directly within pull requests and
GitHub's interface.

## Architecture

### Core Components

- **GHAFormatter**: The main formatter function that processes ESLint results
- **Severity Mapping**: Maps ESLint severity levels (0, 1, 2) to GitHub Actions annotation types (notice, warning,
  error)
- **GitHub Actions Integration**: Uses @actions/core library to create properly formatted annotations

### Key Features

- Seamless ESLint integration via standard formatter interface
- Proper error positioning with line and column information
- Rule ID inclusion for better debugging context
- Grouped output for cleaner GitHub Actions logs

## Technical Stack

- **Language**: TypeScript
- **Runtime**: Node.js ≥18.17
- **Dependencies**: @actions/core for GitHub Actions integration
- **Toolchain**: Vite+ (`vp`), configured in `vite.config.ts`. Its lint rules come from `@ver0/oxlint-config`
- **Build**: `vp pack` bundles `src/index.ts` into `dist/index.js` and `dist/index.d.ts`. `eslint` is a dev dependency,
  so `deps.neverBundle` lists it to keep its types imported and not copied into the declaration file
- **Package Management**: Yarn v4, node-modules linker

## Commands

The commands need the global `vp`: https://viteplus.dev/guide/.

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `vp install`    | Install dependencies               |
| `vp check`      | Format check, lint, and type check |
| `vp fmt`        | Format                             |
| `vp test --run` | Run the tests                      |
| `vp run build`  | Build the package into `dist`      |

Update Vite+ with the global `vp`: run `vp upgrade`, then `vp migrate`. Keep the `vite` resolution that it writes and
undo its other package-manager settings. Replace each `catalog:` with a plain version, because Dependabot cannot update
Yarn catalogs. Then remove the catalog and the added `npmPreapprovedPackages` entries from `.yarnrc.yml`, and any
`vitest` resolution or dependency. Run `vp install` last: it updates the lockfile.

## Usage Context

This formatter is primarily used in CI/CD pipelines where ESLint runs as part of GitHub Actions workflows. It provides
developers with immediate, contextual feedback about code quality issues directly in their pull requests.

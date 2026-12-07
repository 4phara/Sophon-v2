# SOPHON V2 — ADAM'S SOPHONS

Public web edition of the neural interface. The original compiled 3D engine is preserved byte for byte. Sophia, neural animations, module navigation and the 39-stage guided tour run independently of a private PC. ASTRA uses periodically published public scientific snapshots; timestamps identify the source sample. OMEN, SENTINEL, private Obsidian notes and local Autobot telemetry require an explicitly authorized Private Link over Tailscale. Without it, readings remain unavailable. No private host, credentials, personal notes or live machine data are published. Local recovery is retained separately on the owner's machine.

## Launch
GitHub Pages: https://4phara.github.io/Sophon-v2/ (requires Pages to be enabled). Alternatively serve the repository directory using any static HTTP server. The release includes the prebuilt bundle.

## Build
`npm install` then `npm run build` (Three.js and esbuild). The local Windows integration is not part of this public edition.

## ASTRA
GitHub Actions refreshes public NASA/JPL, USNO and NOAA data every six hours, subject to provider and scheduler availability. Data is not real-time. Stale or unavailable sources are labeled. No private data is fetched.

## Private Link
A separately installed private companion on the owner's Windows PC provides allowlisted read-only endpoints over the existing Tailscale HTTPS service. Generate a temporary pairing code from that companion and paste it into Connect PC. The code is held in page memory only, expires after two hours or server restart, and is never stored in the repository. No public PC address, credentials or private records are published. Browser private-network permissions may require opening the site in Safari. The static interface and public ASTRA snapshots remain usable when the private PC is unavailable.

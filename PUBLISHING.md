# Publishing checklist

## Before first publish

- [ ] Create a GitHub repo (e.g. `yossidavid/cardcom-sdk`) and push the code
- [ ] Update `repository`, `bugs`, and `homepage` in `package.json` if the URL differs
- [ ] Create an [npm](https://www.npmjs.com/signup) account
- [ ] Log in: `npm login`
- [ ] Verify the `@yossidavid` scope is available on your npm account
- [ ] Confirm `.env` is in `.gitignore` (never publish secrets)

## Pre-publish checks

```bash
pnpm build                    # compiles dist/
npm pack --dry-run            # shows what will be published (only dist/, README, LICENSE)
```

Expected contents:
- `dist/` — compiled JS + `.d.ts`
- `README.md`
- `LICENSE`

Examples, `.env`, and source are **not** published (`files` field in `package.json`).

## Publish

```bash
# first release
npm publish --access public

# subsequent releases — bump version first
npm version patch   # 0.1.0 → 0.1.1
npm publish
```

Scoped packages (`@yossidavid/...`) are private by default on npm.
`publishConfig.access: "public"` is already set in `package.json`.

## After publish

Users install with:

```bash
pnpm add @yossidavid/cardcom-sdk
```

## Optional (recommended)

- [ ] Add GitHub Actions CI (`pnpm build` on push)
- [ ] Add `CHANGELOG.md` for version history
- [ ] Tag releases on GitHub (`v0.1.0`)
- [ ] Add npm badge to README once published

## What is NOT required for v0.1.0

- 100% API coverage — publish when the core flow works (create → verify → charge token)
- Cardcom approval — this is an unofficial community package
- Tests — nice to have, not a blocker for initial publish

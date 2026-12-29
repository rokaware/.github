# rokaware

Minimal static landing page for [rokaware.com](https://rokaware.com), built with `nuxt@5.0.0-alpha.1` and Nitro v3 static prerendering, deployed to Cloudflare Pages.

## Brand Assets

All vector assets live in `public/`:

- `public/favicon.svg` — `#0A0A0A` + `#0080FF` SVG favicon
- `public/logos/rokaware-symbol-light.svg` / `rokaware-symbol-dark.svg` — standalone symbol (`R` with `#0080FF` detached vector leg)
- `public/logos/rokaware-wordmark-light.svg` / `rokaware-wordmark-dark.svg` — `rokaware` wordmark (`k` with `#0080FF` detached vector leg)
- `public/logos/rokaware-logo-light.svg` / `rokaware-logo-dark.svg` — horizontal symbol + wordmark lockup

## Commands

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm generate
pnpm preview:cf
pnpm deploy
```

## Cloudflare Pages Deployment

Configuration lives in `wrangler.jsonc` (`pages_build_output_dir: ".output/public"`) and `public/_headers`.

Choose one automated deployment method:

1. **GitHub Actions** (configured in `.github/workflows/deploy.yml`):
   - Create the Cloudflare Pages project once (or run `pnpm deploy` locally).
   - Add `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID` to GitHub repository secrets.
2. **Cloudflare Dashboard Git integration**:
   - Connect the repository in **Workers & Pages → Create → Pages → Connect to Git** with build command `pnpm generate` and output directory `.output/public`.
   - Delete `.github/workflows/deploy.yml` so pushes do not deploy twice.

Attach `rokaware.com` (and optionally `www.rokaware.com`) under the Cloudflare Pages project's **Custom domains** tab — Cloudflare creates the DNS records and TLS certificate automatically.

## GitHub Organization Profile

`profile/readme.md` contains the updated landing screen for the `rokaware` GitHub organization, structured so this repository can also live directly inside `rokaware/.github`.

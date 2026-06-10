# Hosting on GitHub Pages

This project is configured for **static export** and deploys with GitHub Actions.

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TWOJ_USER/TWOJ_REPO.git
git push -u origin main
```

## 2. Enable GitHub Pages

1. Open the repo on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually under **Actions**).

After the workflow finishes, your site URL will be:

| Repo name | URL |
|---|---|
| `TWOJ_USER.github.io` | `https://TWOJ_USER.github.io/` |
| Any other name (e.g. `website_promo`) | `https://TWOJ_USER.github.io/website_promo/` |

## 3. Custom domain (optional)

1. **Settings → Pages → Custom domain** — enter e.g. `www.twoja-domena.pl`.
2. At your domain registrar, add DNS records (GitHub shows the exact values).
3. Wait for DNS + HTTPS (usually minutes to a few hours).

Typical records:

- **www** → `CNAME` → `TWOJ_USER.github.io`
- **apex** (`@`) → `A` records to GitHub IPs (listed in GitHub docs)

## 4. Local static build

```bash
npm run build
```

Output is in the `out/` folder.

For a project repo path locally:

```bash
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/website_promo"
npm run build
```

## Notes

- `public/.nojekyll` prevents Jekyll from breaking `_next` assets.
- Language preference uses `localStorage` in the browser — no server needed.
- Free for **public** repositories.

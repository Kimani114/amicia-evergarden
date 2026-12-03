# Amicia Evergarden website

The Amicia Evergarden store, moved off Shopify. It's the store's own Shopify theme, saved as plain HTML, CSS and JavaScript, so it looks and behaves exactly like the Shopify version. That includes the see-through header over the photos, the slide-out menu, search, the scrolling brand name, sliders and hotspots. It's hosted free on **GitHub Pages**, with checkout through **Stripe Payment Links**.

Page addresses match the old Shopify ones (`/products/the-inzio-in-black`, `/pages/our-story`, `/policies/refund-policy`, …), so existing links and search results keep working.

## What's where

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `collections/all.html` | Shop page (all products) |
| `products/the-inzio-in-black.html`, `products/the-inzio-in-red.html` | The two bags (Shopify kept the Griege bag's original "red" address) |
| `pages/our-story.html`, `pages/contact.html`, `pages/faqs.html`, `pages/account.html` | About, Contact, FAQ, Account |
| `policies/*.html` | Terms, Privacy, Shipping, Refund |
| `search.html`, `cart.html`, `thank-you.html`, `404.html` | Search results, cart, after-payment page, not-found page |
| `assets/js/config.js` | **Store settings: payment links, email, form, account link, socials** |
| `assets/js/store.js` | Sends Preorder to Stripe, handles the contact/newsletter forms and search results |
| `assets/js/shim.js` | Stands in for Shopify so the theme's own scripts keep working |
| `assets/theme/` | The Shopify theme's CSS and JavaScript, unchanged |
| `assets/files/`, `assets/fonts/`, `assets/video/` | Photos, fonts, lookbook video |
| `shopify-export/` | Raw product data exported from Shopify, for your records |

To change wording on a page, edit that page's HTML file. The header and footer are repeated in every page, so a menu change needs making in each file. Ask Claude to do it across all pages at once.

## 1. Turn on checkout (Stripe Payment Links)

1. Sign up at stripe.com and finish account activation (bank details for payouts).
2. **Product catalog → Add product**: create "The Inizio In Black" and "The Inizio In Griege", $650.00, one-time.
3. **Payment Links → New** for each product:
   - Turn on **Collect customers' addresses → Shipping**, choosing the countries you ship to.
   - Turn on **Let customers adjust quantity**. Payment Links can't receive the quantity picked on the product page, so customers set it again on the Stripe page.
   - Optional: add a shipping rate.
   - **After payment → Don't show confirmation page → redirect to** `https://amiciaevergarden.com/thank-you`
4. Paste each `https://buy.stripe.com/...` link into `assets/js/config.js` under `stripeLinks` (Griege goes under `the-inzio-in-red`).

Until a link is added, the **Preorder Now** button opens an email to the store instead, so nothing breaks.

Orders, receipts, refunds and payouts are all managed in the Stripe dashboard.

## 2. Contact form and newsletter (optional)

GitHub Pages can't send email by itself. Create a free form at formspree.io and paste its endpoint into `formEndpoint` in `assets/js/config.js`. Until then, both forms open the visitor's email app, addressed to the store email.

## 3. Account page (optional)

The header's account icon and the menu's "Log in" open `pages/account.html`. To let customers see their past orders there, turn on Stripe's customer portal (**Settings → Billing → Customer portal**), copy its login link, and paste it into `accountUrl` in `assets/js/config.js`.

## 4. Social links

Add your Instagram and TikTok URLs in `assets/js/config.js`. The footer icons are already there (as on Shopify) and start linking once they're set.

## 5. Publish on GitHub Pages

Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
The site goes live at `https://kimani114.github.io/amicia-evergarden/` (now redirects to https://amiciaevergarden.com) within a minute or two.

## 6. Point your domain here

Your domain is registered outside Shopify, so it stays where it is. Only its DNS records change.

**Before you switch:** set up Stripe (section 1) so customers can still buy. Keep Shopify open until the new site is live on your domain.

1. **GitHub:** Settings → Pages → Custom domain → enter `amiciaevergarden.com` → Save. This adds a `CNAME` file to the repo.
2. **At your registrar's DNS settings** (GoDaddy, Namecheap, etc.):
   - Delete the old Shopify records: the `A` record `@ → 23.227.38.65` and the `CNAME` record `www → shops.myshopify.com`.
   - Add four `A` records for host `@`:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional, for IPv6: four `AAAA` records for host `@`:
     `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Add a `CNAME` record: host `www` → `kimani114.github.io`
3. **Shopify:** Settings → Domains → remove the domain, so Shopify stops claiming it.
4. Wait for DNS to update (usually under an hour, up to 24 hours). Then in GitHub Pages settings tick **Enforce HTTPS**.
5. Once everything works, cancel the Shopify plan (Settings → Plan → Deactivate store).

Recommended: verify the domain in GitHub (profile **Settings → Pages → Add a domain**) so nobody else can claim it for their Pages site.

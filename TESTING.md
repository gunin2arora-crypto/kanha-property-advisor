# Verification results

Verified 25 December 2026 with Node.js 24 and TensorPass AI Connect 0.1.27.

- `npm ci` dependency lockfile included; initial npm install succeeded.
- `npm test`: 13 automated tests passed (12 catalog/tool tests and one test using the installed SDK's actual runConversation loop with a scripted provider).
- `npm run build`: production build succeeded. Rollup reported nonfatal upstream annotation and bundle-size warnings.
- A Chromium browser opened the production build without uncaught page errors.
- All four listing cards appeared.
- Selecting a ₹3 Cr budget narrowed the catalog to the Ramesh Nagar listing.
- Clicking Connect AI opened the real SDK connection picker with AI Wallet and OpenRouter options.
- At 390 px mobile viewport width, the page did not overflow horizontally.

Not tested: authentication with a real visitor account, an actual provider-generated answer, site-key registration, or deployment to GitHub Pages. These require an account and/or a published domain; follow README.md before sharing the project.

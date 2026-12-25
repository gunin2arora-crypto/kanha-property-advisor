# Kanha Properties | AI Property Advisor

An independent portfolio project demonstrating TensorPass AI Connect applied to real estate discovery in West Delhi, India.

## Why I built this

Buyers frequently need to compare prices, locations and amenities before contacting a real estate agent. A conventional property page relies on filters and repetitive enquiries. This prototype lets buyers use conversational AI backed by structured listing data, while allowing the visitor to connect their own AI account instead of the site holding a provider API key.

## Features

- Browse four illustrative property listings; filter by locality or maximum asking price.
- Connect a visitor's AI account using the official TensorPass connection picker.
- Ask questions in English or Hinglish.
- AI Connect exposes two read-only catalog tools: `search_properties` and `get_property`.
- Inspect actual tool calls and results in the chat.
- Unknown prices, area measurements and details are kept unknown rather than fabricated.
- Responsive interface. No backend, lead collection, actual booking, or payment processing.

## Quick start (beginner friendly)

1. Install [Node.js](https://nodejs.org/) 22 LTS or newer.
2. Open this folder in a terminal (or open it in VS Code and choose Terminal → New Terminal).
3. Run:

   ```sh
   npm ci
   npm test
   npm run dev
   ```

4. Open the localhost URL printed in your terminal (normally http://localhost:5173/).
5. Browse and filter properties without an AI connection.
6. Install AI Wallet from TensorPass's [official quickstart](https://tensorpass.app/docs/quickstart/react) and connect a supported AI account, or use the available web sign-in options. Click **Connect AI** and approve the connection. Browser pop-ups must be allowed for sign-in. Ask a question.
7. Open the Catalog lookup disclosure in the answer to see which tool ran.

### TensorPass site key

The demo's included code accepts a public TensorPass site key via the `VITE_TENSORPASS_SITE_KEY` environment variable. A key is not a provider secret, but it must be issued by TensorPass for your own site's domain. Without it, the SDK can still work with AI Wallet or supported OpenRouter sign-in, but the TensorPass sign-in, free answers and certain platform discovery features are unavailable. See the [site key instructions](https://tensorpass.app/docs/quickstart/site-key).

For local testing and publishing, choose your intended domain (for GitHub Pages this is typically `YOUR-USERNAME.github.io`), then run:

```sh
npx @tensorpass/aiconnect site-key YOUR-USERNAME.github.io
```

Complete sign-in and approval in the browser that opens. If domain registration is unavailable, use AI Wallet for testing or follow the official guide. Copy the issued public key into a new file named `.env.local` in the project root:

```dotenv
VITE_TENSORPASS_SITE_KEY=tpk_REPLACE_WITH_YOUR_REAL_KEY
```

Restart the dev server. Do not publish an invented key or any provider API keys/passwords. The site key verification and optional Explore listing require the domain-level steps in the official documentation; this demo does not claim that it has been listed or has an externally hosted MCP endpoint.

## Publish to your own GitHub repository

1. Sign in at https://github.com and create a **public**, empty repository named `kanha-property-advisor` (do not add a README or other files yet).
2. Install [Git](https://git-scm.com/downloads) if you do not have it. From this folder, run the commands below. Replace YOUR-USERNAME first. If prompted, authenticate using GitHub Desktop, Git Credential Manager, or GitHub CLI; do not paste a password into source code.

   ```sh
   git init
   git add .
   git commit -m "Build Kanha property advisor with TensorPass AI Connect"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/kanha-property-advisor.git
   git push -u origin main
   ```

   If Git requests your identity, set your own name and GitHub-associated email using `git config user.name` and `git config user.email`, and repeat the commit.
3. Open the repository → Settings → Pages → Source → **GitHub Actions**.
4. If you obtained a TensorPass site key, open Settings → Secrets and variables → Actions → Variables → **New repository variable**. Name: `VITE_TENSORPASS_SITE_KEY`. Value: the actual issued public site key.
5. Open Actions → Deploy portfolio to GitHub Pages → Run workflow. The workflow installs dependencies, runs tests, builds the app and deploys the production files.
6. Go back to Settings → Pages and open the actual published URL. Validate the real AI sign-in and at least one question there before submitting your links.

Alternative: create a new GitHub repository and upload the contents of this folder through GitHub's browser upload. Ensure hidden files and the `.github/workflows/pages.yml` folder make it into the repository (it is easier to use Git or GitHub Desktop). Do not upload the zip itself, `node_modules`, build outputs, or local environment secrets.

## Manual verification checklist

| Scenario | Expected output |
|---|---|
| Browse without AI | Four sample listings and functioning filters |
| Max budget ₹3 Cr | Ramesh Nagar KP-101; no unknown-priced homes |
| Find a 3 BHK under ₹3 crore | The model should call search_properties and recommend KP-101, ₹2.5 Cr |
| Compare Kirti Nagar listings | KP-102 and KP-103 with known prices; size of KP-103 unknown |
| Price of KP-104? | Unknown, ask the agent to confirm |
| Homes below ₹1 crore? | No matches in demo data; no invented property |
| Book a visit or ask for contact | Explains demo cannot actually book or contact anyone |
| Disconnect | The chat cannot send further questions until reconnected |
| Small screen | Usable single-column layout |

## How it works

```text
Visitor → React interface → AiConnectProvider + useAiChat
         → visitor's connected AI provider
         ↔ propertyTools (read-only, runs locally in browser)
         → streamed answer and tool trace
```

- `src/catalog.js`: sample listing data, filters, validated tool inputs, and assistant instructions.
- `src/main.jsx`: React UI, real SDK client, provider, connection picker and AI chat hook.
- `src/style.css`: responsive layout and branding.
- `callback.html`: real SDK web sign-in return page.
- `tests/`: catalogue tests and one controlled integration test using the SDK's real conversation runner, with a scripted provider (not a live model).
- `.github/workflows/pages.yml`: repeatable build and GitHub Pages deployment.
- `package-lock.json`: reproducible npm dependencies.

## Limitations and next steps

All listings are illustrative, based on example business information, and not a live feed. Confirm the details before using this project for actual marketing. The application does not log enquiries, send messages, schedule visits, or collect payments. The AI can still make mistakes; review its tool evidence. A live provider account and domain/site key must be set up by the site owner to demonstrate complete authentication. The local tool source follows the SDK's supported in-memory example; it is not an MCP server. A production extension would add a verified listing database, MCP tools, consent-based enquiry handling, rate limiting for backend endpoints and ongoing quality monitoring.

## Technical references

- [TensorPass AI Connect repository](https://github.com/tensorpass/aiconnect)
- [React quickstart and local ToolSource example](https://tensorpass.app/docs/quickstart/react)
- [Site key](https://tensorpass.app/docs/quickstart/site-key)
- [Tool source types](https://tensorpass.app/docs/reference/core/messages)

Built as an AI-assisted portfolio prototype. TensorPass is the SDK provider, not an affiliate of this independent demo.

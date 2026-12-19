# ZYKRON AI setup (Android-friendly)

The website is hosted on GitHub Pages. The AI key must stay on a server, never inside index.html.

## 1. Create a free Gemini API key
1. Open https://aistudio.google.com/apikey
2. Sign in and create an API key.
3. Keep the key private. Do not paste it into GitHub, chat, or the ZYKRON website.

Free-tier model access and request limits depend on Google's current availability and your project. Check your AI Studio usage page.

## 2. Deploy the Worker
1. Open https://dash.cloudflare.com/ and create/sign in to a free account.
2. Open Workers & Pages, choose Create application, then Create Worker.
3. Name it `zy kron-ai` without the space (for example, `zy kron-ai` is not required; `zy kron-ai` can be named `zy kron-ai`).
4. Open the Worker editor. Replace the starter code with the contents of this repository's `worker.js`.
5. Save and deploy. Copy the Worker URL shown by Cloudflare (it ends in `.workers.dev`).

Cloudflare's Workers Free plan currently includes a daily request allowance. See https://developers.cloudflare.com/workers/platform/pricing/.

## 3. Add the secret API key
1. In Cloudflare, open your Worker > Settings > Variables and Secrets.
2. Choose Add, select Secret.
3. Set the variable name to `GEMINI_API_KEY`.
4. Paste your Gemini key as the value and save/deploy.

Do not create a plain-text variable for the key.

## 4. Connect the website
1. Open https://giftsonsolomon1101-hub.github.io/ZYKRON/
2. In Talk to ZYKRON, expand **Connect AI brain**.
3. Paste the Cloudflare Worker URL and tap **Save AI connection**.
4. Send a normal question to test it.

The Worker only accepts requests from the ZYKRON GitHub Pages origin. The free AI quota can run out or change; the app will show an error rather than pretending it replied.

## Notes
- The Gemini API free tier is subject to model availability, rate limits, and Google's terms. Free access is not unlimited or guaranteed forever.
- The Cloudflare Worker free plan has its own limits.
- Do not share the API key. If it is exposed, revoke it in AI Studio and create a new one.

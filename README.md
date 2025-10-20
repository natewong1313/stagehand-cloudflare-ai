# Cloudflare Workers AI Api Stagehand Example

This is a demonstration of using Cloudflare [Workers AI](https://developers.cloudflare.com/workers-ai/) as an AI provider with [Stagehand](https://github.com/browserbase/stagehand) without needing to be in a Cloudflare workers environment. It also uses a local playwright browser for easier development.

## Setting the Stage

Stagehand is an SDK for automating browsers. It's built on top of [Playwright](https://playwright.dev/) and provides a higher-level API for better debugging and AI fail-safes.

## Setup

### Add your Workers AI Api Key
Go [here](https://dash.cloudflare.com/profile/api-tokens), select *Workers AI* from token templates. Once you've got the key, create a `.env` file that mimics `.env.example` and update it with your api key and account id (account id is the id looking thing in the url when you go to [dash.cloudflare.com](https://dash.cloudflare.com))<br />

Then run

```bash
pnpm install
pnpm start
```

## What's Next?

Now you can run Stagehand with the cost-effective Workers AI models in any environment 🔥🔥

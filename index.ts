import "dotenv/config";
import { AISdkClient, Stagehand } from "@browserbasehq/stagehand";
import { chromium as playwright } from "playwright";
import { createWorkersAI } from "workers-ai-provider";

async function main() {
  const browser = await playwright.launch({
    headless: false,
    args: ["--remote-debugging-port=9222"],
  });
  await browser.newPage();

  const workersai = createWorkersAI({
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
    apiKey: process.env.CLOUDFLARE_API_KEY!,
  });

  const stagehand = new Stagehand({
    env: "LOCAL",
    localBrowserLaunchOptions: { cdpUrl: "http://localhost:9222" },
    modelName: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    llmClient: new AISdkClient({
      model: workersai("@cf/meta/llama-3.3-70b-instruct-fp8-fast"),
    }),
    verbose: 1,
  });
  await stagehand.init();
  console.log(`Stagehand Session Started`);

  const page = stagehand.page;

  await page.goto("https://stagehand.dev");

  console.log("Extracting");
  const extractResult = await page.extract(
    "Extract the value proposition from the page.",
  );
  console.log(`Extract result:\n`, extractResult);

  const actResult = await page.act("Click the 'Evals' button.");
  console.log(`Act result:\n`, actResult);

  await stagehand.close();
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import test from "node:test";
import assert from "node:assert/strict";

process.env.VERCEL = "1";
process.env.GROQ_API_KEY = "test-groq-key";

const { default: app } = await import("../src/backend/server.mjs");

test("refines a Jira strategy through the configured Groq API", async (t) => {
  const originalFetch = globalThis.fetch;
  let groqRequest;
  globalThis.fetch = async (input, options) => {
    if (String(input).startsWith("http://127.0.0.1:")) return originalFetch(input, options);
    groqRequest = { url: String(input), options };
    return new Response(JSON.stringify({
      choices: [{ message: { content: JSON.stringify({ purpose: "Refined by Groq." }) } }]
    }), { status: 200, headers: { "content-type": "application/json" } });
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const server = app.listen(0, "127.0.0.1");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await new Promise((resolve) => server.once("listening", resolve));

  const response = await originalFetch(`http://127.0.0.1:${server.address().port}/api/strategy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ticket: {
        key: "QA-123",
        summary: "Synthetic strategy test",
        description: "Synthetic test data.",
        acceptanceCriteria: "The test is isolated.",
        reporter: "To be confirmed",
        assignee: "To be confirmed",
        labels: [],
        components: [],
        linkedIssues: [],
        subTasks: [],
        parentEpic: "To be confirmed"
      }
    })
  });
  const strategy = await response.json();

  assert.equal(response.status, 200);
  assert.equal(groqRequest.url, "https://api.groq.com/openai/v1/chat/completions");
  assert.equal(groqRequest.options.headers.Authorization, "Bearer test-groq-key");
  assert.equal(strategy.sections.find((section) => section.title === "1. Purpose").paragraphs[0], "Refined by Groq.");
});

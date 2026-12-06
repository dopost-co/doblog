import { describe, expect, it } from "vitest";
import { aiErrorHint } from "@/lib/autopilot/ai-errors";

describe("aiErrorHint", () => {
  it("explains an OpenAI account without credits", () => {
    expect(aiErrorHint("429 You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.")).toMatch(/run out of credits/);
  });
  it("leaves other errors to their own message", () => {
    expect(aiErrorHint("The AI could not produce a valid article draft")).toBeNull();
    expect(aiErrorHint(null)).toBeNull();
  });
});

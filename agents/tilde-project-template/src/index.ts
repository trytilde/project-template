/**
 * An agent in one file: what Tilde's registry holds for it and how it runs. The folder is the
 * agent: `prompts/instructions.md` is its system prompt, and each folder of a `skills/` folder
 * beside it (`skills/<name>/SKILL.md`) is a skill.
 *
 * `tilde deploy` from the project applies every agent under `agents/` and runs it hosted by
 * Tilde, on Tilde's managed inference. On a self-hosted Tilde name a connection of your own:
 * `inference: openai.ref("prod")` (from `@trytilde/iac`) with one of its model IDs.
 */
import { defineAgent, serve, tool } from "@trytilde/agent";
import { z } from "zod";

const currentTime = tool({
  name: "currentTime",
  description: "The current date and time in a time zone.",
  summary: "Looked up the time",
  input: z.object({
    timeZone: z.string().default("UTC").describe("An IANA time zone, such as Europe/Paris."),
  }),
  execute: ({ timeZone }) => ({
    now: new Date().toLocaleString("en-GB", { timeZone, dateStyle: "full", timeStyle: "short" }),
    timeZone,
  }),
});

export const agent = defineAgent({
  key: "tilde-project-template",
  name: "Tilde Project Template",
  description: "Answers questions for whoever asks.",
  model: "anthropic/claude-sonnet-5.5",
  capabilities: { threadRead: true, toolsInvoke: "all" },
  concurrency: "queue",
  // Public Tilde chat reaches the whole team. For named members, see the README.
  channels: [{ access: "public" }],
  tools: [currentTime],
});
export const handler = serve(agent);

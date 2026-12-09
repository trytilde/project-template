# tilde-project-template

A [Tilde](https://trytilde.ai) project: each folder under `agents/` is one agent.

```
agents/
  assistant/
    src/index.ts              the agent: its model, capabilities, channels and tools
    prompts/instructions.md   its system prompt
    skills/                   its skills, one folder each
```

## Start

```sh
npm install
tilde login
tilde deploy
```

`tilde deploy` creates or updates every agent of the project and releases its code
(`--dry-run` shows the plan first). Then talk to one:

```sh
tilde rex assistant
tilde agent test assistant "What time is it in Tokyo?"
```

## Look around

```sh
tilde agent status assistant
tilde logs search assistant --since 1h
tilde traces search assistant --since 1h
```

`tilde --help` lists the rest: connections, tools, skills, sandboxes, teams, API keys and
billing.

## Add an agent

Copy `agents/assistant` to `agents/<name>`, change the `key` and `name` in its
`src/index.ts`, and run `tilde deploy`.

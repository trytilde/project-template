# tilde-project-template

A [Tilde](https://trytilde.ai) project: each folder under `agents/` is one agent.

```
agents/
  tilde-project-template/
    src/index.ts              the agent: its model, capabilities, channels and tools
    prompts/instructions.md   its system prompt
```

## Start

```sh
npm install
tilde login
tilde deploy
```

`tilde deploy` creates or updates every agent of the project and releases its code
(`--dry-run` shows the plan first). Then talk to it:

```sh
tilde chat tilde-project-template
tilde agent test tilde-project-template "What time is it in Tokyo?"
```

## Look around

```sh
tilde agent status tilde-project-template
tilde agent sessions tilde-project-template
tilde logs search tilde-project-template --since 1h
tilde traces search tilde-project-template --since 1h
```

`tilde --help` lists the rest: connections, tools, skills, sandboxes, teams, API keys and
billing.

## Deploy from GitHub

`.github/workflows/deploy.yml` runs `tilde deploy` on every push to `main`, as a deploy key of
your team. Make the key and store it as the repository's `TILDE_DEPLOY_KEY` secret:

```sh
tilde api-keys create --team <team> --name github --stdout | gh secret set TILDE_DEPLOY_KEY
```

Then push to `main`.

## Add an agent

Copy `agents/tilde-project-template` to `agents/<name>`, change the `key` and `name` in its
`src/index.ts` and the name in its `package.json`, and run `tilde deploy`.

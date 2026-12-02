# Contributing

## Local development

Install Node.js 22.18+ (22.x) or 24+, and Docker with the Compose plugin.
Start Docker before running the stack. From the repository root:

```sh
npm ci
npm start
```

`npm start` starts MongoDB and waits for it to be ready, then runs Vue and
Express in development mode. Open <http://127.0.0.1:5173>. Vite forwards
`/api` requests to Express on port 5000. No cloud credentials are required.
The defaults work without a `.env` file; copy `.env.example` to `.env` only
if you need to override them.

Press `Ctrl+C` to stop Vue and Express, then run `docker compose down` to
stop MongoDB. This retains the database volume.

### Verify the setup manually

1. Open the app and check for **API e MongoDB raggiungibili.** You can also run
   `curl -i http://127.0.0.1:5173/api/v1/health` to check the proxy: expect
   HTTP 200 and `{"database":"reachable"}`.
2. Insert a test record from another terminal at the repository root:

   ```sh
   docker compose exec mongo mongosh facciamo_trento --quiet --eval \
     'db.setup_checks.replaceOne({_id: "local-dev"}, {_id: "local-dev", ok: true}, {upsert: true})'
   ```

3. Stop the stack as described above, then run `npm start` again. Confirm
   that the record is still present:

   ```sh
   docker compose exec mongo mongosh facciamo_trento --quiet --eval \
     'db.setup_checks.findOne({_id: "local-dev"})'
   ```

## VS Code workspace

If you use VS Code, open `.vscode/Facciamo Trento.code-workspace`. The
workspace recommends Vue, Container Tools, a PDF viewer, Wiremd Live Preview,
and MongoDB for VS Code.
It excludes generated `dist` directories from search. VS Code and the extensions are optional.

## Commit conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.
Running `npm ci` from the root of a Git clone installs the Husky hooks. On each
commit, the `commit-msg` hook runs commitlint. If a message is rejected, read the
reported rules, fix the message, and retry. For example:

```text
feat(app): add activity filters
fix(api): handle missing activity
docs: clarify local setup
```

## AI co-authors

Keep the human as the Git author. For AI-assisted commits, add one `Co-authored-by` trailer per contributing model after a blank line. Name the model, not the CLI.

Use `<model-slug>@ai.invalid` for every model. Lowercase the model name and replace spaces with hyphens.

For example:

```text
Co-authored-by: GPT-6.2 Sol <gpt-6.2-sol@ai.invalid>
```

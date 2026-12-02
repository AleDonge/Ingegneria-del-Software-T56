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
Restart the dev server after changing `.env`.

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

If you use VS Code, open `.vscode/Facciamo Trento.code-workspace`. It
excludes generated `dist` directories from search and recommends the
Dev Containers extension.

### Develop in a local Dev Container

Start Docker with the Compose plugin, install the recommended extension,
and choose **Dev Containers: Reopen in Container**. No hosted environment
or host Node.js installation is needed.

The container uses Node.js 24 and installs the OpenCode CLI, project dependencies, and
the Vue, Container Tools, PDF Viewer, Wiremd Live Preview, and MongoDB
extensions. Compose starts MongoDB and stores its data in a local Docker
volume without publishing its port to the host.

If you already have the container open, choose **Dev Containers: Rebuild
Container** to install OpenCode. Then run `opencode` in the container terminal.

In the VS Code container terminal, run `npm run dev`, then open
<http://127.0.0.1:5173> through the forwarded port. Use `npm start` instead
when developing directly on the host as described above.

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

## CI and releases

GitHub Actions builds the frontend on pull requests targeting `main` and on
pushes to `main`. The `Test` step runs the root `npm test` script when it is
configured.

After CI passes for the current commit on `main`, the CD workflow uses
semantic-release to publish a version tag and a GitHub Release with release
notes. `fix` and `perf` trigger a patch, `feat` a minor release, and `!` or a
`BREAKING CHANGE` footer a major release. Use a Conventional Commit title
when squash-merging so semantic-release can identify the change. If no
commit warrants a release, the workflow publishes nothing. The CD badge
tracks release automation; deployment is not configured.

## AI co-authors

Keep the human as the Git author. For AI-assisted commits, add one `Co-authored-by` trailer per contributing model after a blank line. Name the model, not the CLI.

Use `<model-slug>@ai.invalid` for every model. Lowercase the model name and replace spaces with hyphens.

For example:

```text
Co-authored-by: GPT-6.2 Sol <gpt-6.2-sol@ai.invalid>
```

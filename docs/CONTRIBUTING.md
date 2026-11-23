# Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

## AI co-authors

Keep the human contributor as the Git author. If an AI agent contributed to the work in a commit, credit it with a `Co-authored-by` trailer at the end of the commit message, separated from the subject or body by a blank line. Use one trailer per contributing agent, and omit the trailer for human-only commits.

Credit the model that contributed, not the CLI used to run it. For OpenAI models, use the model name and `noreply@openai.com`. For example:

```text
Co-authored-by: GPT-6.2 Sol <noreply@openai.com>
```

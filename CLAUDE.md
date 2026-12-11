# KL Entertainment — Project Notes

## Core Development Principles

1. **Finish means committed and pushed** — when a task is done, commit it and push to the remote; never leave finished work only on your local machine.
2. **Branch + PR for substantial work** — do larger changes on a dedicated branch and merge via a pull request, not by committing straight to the mainline.
3. **Deploy only from the default branch (`main`/`master`), after the tests pass** — keep other branches out of production.
4. **Never commit secrets** — passwords, API keys, and tokens never go to GitHub; keep them in `.env` / environment config, which stays gitignored.

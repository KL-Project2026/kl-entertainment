## 기본 개발 원칙

- 토큰·비밀번호·키 같은 비밀값은 만들거나 읽거나 적지 않는다. .env와 비밀 파일은 커밋하지 않는다.
- main에 직접 푸시하지 않고 PR로만 올린다. 머지는 SOHO가 글로 승인할 때만 한다.
- DB 마이그레이션은 따로 물어보고, 실제(운영) DB에는 SOHO가 글로 승인할 때만 적용한다.
- 테스트에서 운영 데이터를 건드리지 않는다.
- 원본은 남기고 사본에서 작업한다. 삭제는 명확한 승인을 받고 한다.
- 머지 전에 테스트를 돌리고 결과를 보고한다.

# KL Entertainment — Project Notes

## Core Development Principles

1. **Finish means committed and pushed** — when a task is done, commit it and push to the remote; never leave finished work only on your local machine.
2. **Branch + PR for substantial work** — do larger changes on a dedicated branch and merge via a pull request, not by committing straight to the mainline.
3. **Deploy only from the default branch (`main`/`master`), after the tests pass** — keep other branches out of production.
4. **Never commit secrets** — passwords, API keys, and tokens never go to GitHub; keep them in `.env` / environment config, which stays gitignored.

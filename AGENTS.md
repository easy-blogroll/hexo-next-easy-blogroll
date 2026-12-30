# Easy Blogroll for Hexo and NexT

Target NexT only. Use CommonJS and vanilla JavaScript. Reuse Hexo and NexT facilities.

## Plugin constraints

- Follow the [theme configuration and tag rules](README.md#connect-a-next-site) and [generation behavior](README.md#generate-the-site).
- Keep form validation aligned with the [submission API](https://github.com/easy-blogroll/server/blob/master/APIS.md#submission-and-generation) and the target grid delimiter.
- Preserve manual entries and source files. Refresh approved links even on incremental builds.
- Read `BLOGROLL_BUILD_SECRET` only during generation. Keep it out of theme configuration, browser assets and published files.

## Development and acceptance

- Sync `en`, `zh-hans` and `zh-hant`.
- Delegate independent implementation to `hexo_plugin` and milestone reviews to read-only `reviewer`.
- Run `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm test:coverage` and `pnpm pack`.
- Use `node:test` with [jsdom and Hexo lifecycle tests](README.md#development). Run `pnpm exec hexo generate --bail` from a real Hexo site.

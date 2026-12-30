# Repository Guidelines

## Project overview

Easy Blogroll connects one blog to a self-hosted service managed by one administrator. The current plugin supports Hexo with NexT.
Visitors submit links, the owner moderates them, and the next blog build publishes approved links alongside manual entries.
Keep the design simple for this low-concurrency workload.

### Hexo plugin

- Target NexT only. Use CommonJS and vanilla JavaScript. Reuse Hexo and NexT facilities where possible.
- Read the theme's `blogroll` section from `_config.next.yml`. [default.yml](default.yml) sets `enable: false`.
  [config.js](src/config/config.js) supplies the defaults `enable: false` and `lang: zh-hans` before applying overrides and [validating them](src/config/validate.js).
- Process at most one `{% blogroll_submit_form %}` and one `{% generate_linkgrid %}` on the configured page. Ignore both elsewhere.
- Keep public form validation consistent with the submission API. Also reject fields that conflict with the target grid's delimiter, using NexT's default when undetectable.
- Fetch once per enabled build with a generation marker, even when Hexo reuses an unchanged page. Skip the request without a marker.
  Support both `linkgrid` and `lg`, respect their delimiters and replace only the marker in memory. Preserve manual links and source files.
- Fail the build on request failure, unsuccessful HTTP status, invalid JSON or a non-array response. Warn and skip individual invalid rows.
- Read `BLOGROLL_BUILD_SECRET` only at build time. Keep it out of theme configuration, browser assets and published files.

## Development

Follow .editorconfig. Use strict JavaScript, single quotes, semicolons and multiline trailing commas.
Keep en, zh-hans and zh-hant in sync. Check the [server API](https://github.com/easy-blogroll/server/blob/master/APIS.md) for compatibility.
Delegate independent plugin work to hexo_plugin and ask reviewer to check milestones read-only. Report blockers to the main agent.
Run `pnpm install --frozen-lockfile`, `pnpm test` and `pnpm pack`. Maintain at least 80% branch coverage.
Use node:test, jsdom and the Hexo lifecycle tests. Check real blog generation with `pnpm exec hexo generate --bail`.

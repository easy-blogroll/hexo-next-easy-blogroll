# Easy Blogroll for Hexo and NexT

Visitors can submit links from your blog. You review them in the [Easy Blogroll server](https://github.com/easy-blogroll/server). The next Hexo build adds approved links to your NexT link grid alongside the links you maintain by hand.

## Connect a NexT site

Use Node.js 24 or later, Hexo 7 or later and the NexT theme. Set up the server and a Cloudflare Turnstile widget for your blog's hostname first. Keep the Turnstile secret on the server.

Install from source with pnpm 12.21.0. Clone the plugin outside your Hexo site and install its dependencies.

```sh
git clone https://github.com/easy-blogroll/hexo-next-easy-blogroll.git
cd hexo-next-easy-blogroll
pnpm install --frozen-lockfile
```

From the Hexo site directory, add the local checkout. Replace the path with the directory you cloned.

```sh
pnpm add /path/to/hexo-next-easy-blogroll
```

Once the package is published to npm, you can install it directly with `pnpm add @boris1993/hexo-next-easy-blogroll`.

In `_config.next.yml`, enable the plugin and enter the server origin and the widget's public site key.

```yaml
blogroll:
  enable: true
  serverURL: https://blogroll.example.com
  blogrollPage: friends
  turnstileSiteKey: YOUR_TURNSTILE_SITE_KEY
  lang: en
```

Use HTTPS for the server origin. Local development also supports HTTP on loopback addresses. The page name must be a single folder under `source`. The form supports `en`, `zh-hans` (default) and `zh-hant`.

Create `source/friends/index.md` with the following content.

```liquid
---
title: Friends
---
{% linkgrid %}
Example | https://example.com/ | A manual link | https://example.com/favicon.ico
{% generate_linkgrid %}
{% endlinkgrid %}

{% blogroll_submit_form %}
```

Each plugin tag can appear once on the configured page. Put the generation marker on its own line inside a NexT `linkgrid` or `lg` block. Omit the marker for a form-only page or omit the form to display links only.

## Generate the site

In the server's admin portal, go to **Settings → Build secret**, then choose **Show** and **Copy**. Store the value in the Hexo build environment as `BLOGROLL_BUILD_SECRET`. Keep it out of the theme configuration, source files and browser code. Update the build environment whenever you reset the secret.

```sh
pnpm exec hexo generate --bail
```

With the marker present, Hexo requests approved links once per build, even when the Markdown is unchanged. The source file stays intact. If the request fails or the server returns an invalid list, generation fails. Invalid individual rows produce warnings and are skipped. Without a marker, the plugin skips the request and needs no build secret.

## Development

Use pnpm 12.21.0 from the plugin repository root.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test:coverage
pnpm pack
```

Use `pnpm format` to fix layout issues and `pnpm test` to run tests without coverage.
CI requires 80% aggregate branch coverage across plugin modules loaded by the tests. Node.js 24 omits files that never load.

The suite uses jsdom for the browser form and [Hexo lifecycle tests](test/integration/lifecycle.test.js) for NexT generation and incremental builds. Tests run without a live server. The pnpm configuration supplies the missing `css` dependency for NexT 8.29.1.

## Publishing

For the first release, an authorized maintainer can run `pnpm pack --pack-destination /path/to/output`, switch to that directory outside the repository, and run `npm publish ./boris1993-hexo-next-easy-blogroll-0.0.1.tgz --access public` with npm authentication. Use the filename printed by pnpm for the chosen version.


Configure an [npm trusted publisher](https://docs.npmjs.com/trusted-publishers/) for `@boris1993/hexo-next-easy-blogroll` with GitHub owner `easy-blogroll`, repository `hexo-next-easy-blogroll` and workflow filename `publish.yml`. Commit an unused package version to `master`, then run **Publish to npm** manually from that branch. The workflow runs the tests before publishing the package.

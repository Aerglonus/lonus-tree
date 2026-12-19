# Lonus

## Editing the homepage

Manage all homepage content in [src/config.ts](src/config.ts).

Edit `profile` to change your name, bio and public email address. Your name supplies the image alt text. Your bio supplies the page description.

To change your picture, replace `src/assets/profile.jpg` or put another image in `src/assets/` and update the import in `config.ts`.

### Page title, favicon and headings

- Set `page.title` to the browser tab title. The default includes `profile.name` automatically.
- Put your favicon in `public/` and set `page.favicon` to its public path, such as `/favicon.svg`.
- Edit `page.headings.project` for one featured project, `page.headings.projects` for multiple projects and `page.headings.socials` for the social links.

### Theme

Edit `theme` in [src/config.ts](src/config.ts) and preview changes with `npm run dev`.

- Set `background.pattern` to `patterns.dots`, `patterns.grid`, `'none'` or a CSS background image. Adjust `background.dotSize` for the solid dot radius and `background.spacing` for the distance between repeats in both directions. Try `dotSize: '1.5px'` and `spacing: '24px'` for larger, more widely spaced dots. Both presets use `colors.dots`.
- `colors` controls the page, portrait, social buttons and project card. For example, change `background` and `dots` together for the dotted backdrop. The project color sits behind the illustration.
- `fonts` controls general text (`body`), the name and project titles (`titles`), and section labels (`headings`).
- `fontSizes` and `fontWeights` set each text style. For example, set `fontSizes.name` to `'3rem'` and `fontWeights.name` to `800`.
- `lineHeights` sets unitless line spacing. `letterSpacing` controls the space between characters.
- `sizes` sets the maximum page width, portrait width and minimum heights for project cards, project buttons and social links. Try `pageMaxWidth: '540px'`, `portrait: '120px'` and `socialMinHeight: '64px'`. The page still fits narrow screens. Buttons can grow to fit content. Use `buttonMinHeight: 'auto'` to size the project button from its text and padding.
- `iconSizes` controls the portrait accent, social logos, social arrows, project arrow and email icon. The project arrow defaults to `'1em'` so it follows the button text size.
- `spacing` controls page margins, gaps and padding. For example, use `socialGap: '18px'` and `socialPadding: '8px 20px'` for roomier social links.
- `borderWidths` and `borderRadius` style the portrait, project card, project button and social links. For example, set `borderWidths.project` to `'3px'` and `borderRadius.project` to `'12px'`. Use `'0'` to remove a border or make corners square.
- `shadows` accepts CSS box shadows such as `'0 4px 12px #0002'` or `'none'`. Set `social` for the resting state and `socialActive` for the pressed state.
- Keys beginning with `mobile` override their desktop equivalents on screens up to 455px wide.
- `landscape` controls the illustration on every project card. Set `skyTop` and `skyBottom` to the same color for a solid sky.

### Hover effects and motion

Edit these groups in `theme` in [src/config.ts](src/config.ts). Set any individual effect to `'none'` to turn it off.

- `hover.project` and `hover.social` accept transforms such as `'translateY(-4px)'` or `'scale(1.02)'`. Keyboard focus uses the same effect. Set `hover.emailDecoration` to change the email underline.
- `pressed.social` controls movement while pressing a social link. Its hover color and pressed shadow use `colors.socialHover` and `shadows.socialActive`.
- `transitions.project` and `transitions.social` set which changes animate and how quickly. Try `'transform 200ms ease-out, background-color 150ms ease'` for social links. An instant transition still applies the hover effect.
- `animations` controls entrance effects for `profile`, `projects`, `socials` and `footer`. Choose `'fadeIn 300ms ease-out'` or `'riseIn 400ms ease-out 100ms backwards'`. The second example waits 100ms before starting. All four default to `'none'`.

Visitors who prefer reduced motion skip transforms, transitions and entrance animations.

### Google Fonts

In `theme.fonts`, set `google` to the family name from [Google Fonts](https://fonts.google.com/). For example, to use Inter for body text, change the body entry to

```ts
body: { google: 'Inter', fallback: 'system-ui, sans-serif' },
```

The page requests the weights in `theme.fontWeights` automatically. Choose weights supported by each family. For a regular-only font, set each corresponding weight to `400`. The fallback stack applies while the font loads or if it is unavailable.

Leave `google` empty to use the fallback stack alone. When enabled, visitors' browsers load the selected families directly from Google. Shared families and weights are requested only once.

### Socials and featured projects

- Edit `socials` to change a profile name, URL or icon. Set `enabled: false` to hide a profile.
- Edit `projects` to change a project name, description, URL or button text. Set `featured: false` to hide a project.

Copy an entry inside either array to add a link, delete it to remove it, or move it to change the display order. Sections with no visible entries disappear.

Choose an `icon` from [Font Awesome Free Brands](https://fontawesome.com/search?ic=brands&ip=classic&o=r&f=brands). Use editor autocomplete in `config.ts` for the exact export name, such as `icon: 'faDiscord'` or `icon: 'faYoutube'`. Astro renders the SVG at build time.

Brand icons by [Font Awesome](https://fontawesome.com/) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Local builds

Use Node.js 24.24.0 (pinned in `.node-version`) and npm. Run `npm ci`, then `npm run dev` to preview the portfolio. Run `npm run build` and `npm run typecheck` before deploying.

The `svgo@4` and `css-select@6` overrides pin `css-what` to 8.1.0 because SVGO and its selector engine currently request the affected 7.x release. Remove the overrides once the upstream packages accept a patched version, then run `npm audit` and verify SVG optimization.

## Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/basics)
[![Open with CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/withastro/astro/tree/latest/examples/basics)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/withastro/astro?devcontainer_path=.devcontainer/basics/devcontainer.json)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

![just-the-basics](https://github.com/withastro/astro/assets/2244813/a0a5533c-a856-4198-8470-2d67b1d7c554)

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Card.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

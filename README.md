# Code Layers POC: hybrid (Angular) components

A small Angular 21 app that acts as a mini component library for the **hybrid flows** (web views) inside native
iOS and Android apps. It exists to test **Figma Code Layers**: running this repo as a live,
interactive layer on the Figma canvas and syncing changes between Figma and GitHub.

## What's inside

| Path | What it is |
| --- | --- |
| `src/styles.css` | Design tokens as CSS custom properties (colour, spacing, radius, type) |
| `src/app/components/button.ts` | `<poc-button>`: `variant` primary / secondary / ghost, `size` md / sm, `disabled`, `fullWidth` |
| `src/app/components/text-field.ts` | `<poc-text-field>`: `label`, `placeholder`, `hint`, `error`, `disabled`, two-way `value` |
| `src/app/components/alert.ts` | `<poc-alert>`: `tone` info / success / warning / error, `title` |
| `src/app/components/list-item.ts` | `<poc-list-item>`: `title`, `subtitle`, `initials`, `trailing`, `chevron` |
| `src/app/app.html` | Two views: a **Components** showcase and an **Add a payee** flow demo |

## Run it locally

```bash
npm install
npm start        # http://localhost:4200
npm run build    # production build in dist/
```

Requires Node 20.19+, 22.12+ or 24+.

## Storybook

Every component has a stories file next to it (`src/app/components/*.stories.ts`), with one story per
variant and a generated docs page with all inputs.

```bash
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

In a Figma code layer, set the environment variable `POC_STORY` to `button`, `text-field`, `alert` or
`list-item` and the layer opens that component's Storybook docs page without Storybook's own interface, so Figma's point and edit can select the real component. Without it,
the layer runs the full app. See `.figma/make/dev`.

Live: https://humixbe.github.io/code-layers-poc/storybook/ (rebuilt on every merge into `main`, next to
the app at https://humixbe.github.io/code-layers-poc/).

## Things to try with Code Layers

1. **Code → Figma:** change a token in `src/styles.css` (for example `--color-brand`) or a component
   on GitHub, then pull the change into the code layer in Figma and watch the canvas update.
2. **Figma → code:** in Figma, select the code layer and ask the agent for a change
   ("add a `danger` variant to the button"), or edit the code directly. Then push to a branch and
   create a pull request back to this repo.
3. **Design on top of code:** duplicate the code layer, try a variation, and compare it with the
   original next to it on the canvas.

## Notes

- Code Layers only run **web** apps. The native iOS (SwiftUI/UIKit) and Android (Compose/XML)
  code can't run as a code layer. For those, look at Figma **Code Connect**, which maps Figma
  components to real native code snippets in Dev Mode (Organization or Enterprise plan).
- No real customer data, APIs or company code is used here. The IBAN in the demo is a public
  example number.

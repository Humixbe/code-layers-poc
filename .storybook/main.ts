import { defineMain } from '@storybook/angular-vite/node';

// In a Figma code layer, POC_STORY (for example "button") limits Storybook to that
// one component, so each Figma component page can show only its own component.
const focus = process.env['POC_STORY'];

export default defineMain({
  stories: focus
    ? [`../src/app/components/${focus}.stories.ts`]
    : ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
  framework: '@storybook/angular-vite',
  // Tells the Storybook UI (manager.ts) to hide its sidebar and panels.
  env: (config) => ({ ...config, STORYBOOK_FOCUS: focus ?? '' }),
  // The code layer preview is served through Figma's own domain.
  viteFinal: (config) => ({ ...config, server: { ...config.server, allowedHosts: true } }),
});

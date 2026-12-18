import { addons } from 'storybook/manager-api';

// Focused on one component (POC_STORY in a Figma code layer): show only the
// component's docs page, without Storybook's sidebar, toolbar and panels.
if (process.env['STORYBOOK_FOCUS']) {
  addons.setConfig({ showNav: false, showPanel: false, showToolbar: false });
  addons.register('poc-focus', (api) => {
    api.toggleNav(false);
    api.togglePanel(false);
    api.toggleToolbar(false);
  });
}

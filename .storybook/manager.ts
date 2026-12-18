// Focused on one component (POC_STORY in a Figma code layer): open that component's
// docs page without Storybook's own interface around it. Storybook normally shows
// stories inside an iframe, which Figma's point and edit cannot reach; on this page
// the real Angular components are part of the page itself, so they can be selected.
const focus = process.env['STORYBOOK_FOCUS'];

if (focus) {
  window.location.replace(`iframe.html?id=components-${focus}--docs&viewMode=docs`);
}

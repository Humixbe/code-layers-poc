// A "state" control for stories: shows a component as hovered, pressed or focused
// without touching it, so the state can be inspected and edited (for example with
// Figma's point and edit).
//
// The pseudo-states addon rewrites every :hover, :active, :focus and :focus-visible
// rule into a class (.pseudo-hover-all, ...). Putting that class on the component's
// host element puts everything inside it in that state.

export type InteractionState = 'default' | 'hover' | 'pressed' | 'focus';

const STATE_CLASSES: Record<InteractionState, string> = {
  default: '',
  hover: 'pseudo-hover-all',
  pressed: 'pseudo-active-all',
  focus: 'pseudo-focus-all pseudo-focus-visible-all',
};

/** The class attribute to put on the component's host element for a state ('' for default). */
export const stateAttr = (state: unknown): string => {
  const classes = STATE_CLASSES[state as InteractionState];
  return classes ? `class="${classes}"` : '';
};

/** The argType for the control. Not a component input, so it sits in its own category. */
export const stateArgType = (options: InteractionState[]) => ({
  control: 'inline-radio' as const,
  options,
  description: 'Interaction state, forced for inspection (Storybook only, not an input)',
  table: { category: 'Storybook', defaultValue: { summary: 'default' } },
});

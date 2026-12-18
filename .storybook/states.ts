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

/**
 * The story template for the state control: the component once per state, each in its
 * own wrapper, with only the selected state shown (the others are hidden by
 * preview-head.html).
 *
 * Every state is a separate element on purpose. Figma's point and edit applies an edit
 * to the element you select ("This element only"). If one element switched between
 * states, a colour set on Default would also cover Hover. Now an edit stays on the state
 * it was made on.
 *
 * The selected state is marked with a static class, not an Angular binding, so it is
 * visible from the very first paint. With a binding every state was hidden until the
 * first change detection, and the docs canvas could measure its height in that moment
 * and stay too low (clipping the component).
 *
 * `element` gets the class attribute for a state ('' for default) and returns the
 * component's markup.
 */
export const stateTemplate = (
  states: InteractionState[],
  selected: unknown,
  element: (classAttr: string) => string,
): string => {
  const shown = states.includes(selected as InteractionState) ? selected : states[0];
  return states
    .map((state) => {
      const classes = STATE_CLASSES[state];
      const wrapper = state === shown ? 'poc-state poc-state-shown' : 'poc-state';
      return `<div class="${wrapper}">${element(classes ? `class="${classes}"` : '')}</div>`;
    })
    .join('');
};

/** The argType for the control. Not a component input, so it sits in its own category. */
export const stateArgType = (options: InteractionState[]) => ({
  control: 'inline-radio' as const,
  options,
  description: 'Interaction state, forced for inspection (Storybook only, not an input)',
  table: { category: 'Storybook', defaultValue: { summary: 'default' } },
});

/**
 * "Show code" snippet for a story that uses stateTemplate: the component once, with its
 * args as attributes, instead of the hidden per-state copies. `content` names the arg
 * that is projected content (for example a button's label).
 */
export const componentSnippet = (tag: string, args: Record<string, unknown>, content?: string): string => {
  const attrs = Object.entries(args)
    .filter(([key, value]) => key !== 'state' && key !== content && typeof value !== 'function')
    .flatMap(([key, value]) => {
      if (typeof value === 'string') return value ? [`${key}="${value}"`] : [];
      if (typeof value === 'boolean') return value ? [`[${key}]="true"`] : [];
      if (typeof value === 'number') return [`[${key}]="${value}"`];
      return [];
    });
  const open = [tag, ...attrs].join(' ');
  return content ? `<${open}>${args[content] ?? ''}</${tag}>` : `<${open} />`;
};

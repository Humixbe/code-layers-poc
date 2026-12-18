import { argsToTemplate } from '@storybook/angular-vite';
import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { componentSnippet, stateArgType, stateTemplate, type InteractionState } from '../../../.storybook/states';
import { ButtonComponent } from './button';

const BUTTON_STATES: InteractionState[] = ['default', 'hover', 'pressed', 'focus'];

const meta = preview.meta({
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    type: { control: 'inline-radio', options: ['button', 'submit'] },
    // Internal helper, not part of the component's API.
    classes: { table: { disable: true } },
    state: stateArgType(BUTTON_STATES),
  } as object,
  args: { variant: 'primary', size: 'md', disabled: false, fullWidth: false, pressed: fn(), state: 'default' } as object,
  // The label is projected content (<poc-button>Label</poc-button>), not an input.
  // The state is a Storybook-only control: one button per state, only the selected one
  // shown (see .storybook/states.ts).
  render: (args) => {
    const { label, state, ...inputs } = args as typeof args & { label?: string; state?: string };
    return {
      props: { ...inputs, label: label ?? 'Button', state: state ?? 'default' },
      template: stateTemplate(BUTTON_STATES, (cls) => `<poc-button ${cls} ${argsToTemplate(inputs)}>{{ label }}</poc-button>`),
    };
  },
  parameters: {
    docs: { source: { transform: (_code: string, { args }: { args: Record<string, unknown> }) => componentSnippet('poc-button', args, 'label') } },
  },
});

export const Primary = meta.story({ args: { label: 'Primary' } as object });
export const Secondary = meta.story({ args: { variant: 'secondary', label: 'Secondary' } as object });
export const Ghost = meta.story({ args: { variant: 'ghost', label: 'Ghost' } as object });
export const Small = meta.story({ args: { size: 'sm', label: 'Small' } as object });
export const Disabled = meta.story({ args: { disabled: true, label: 'Disabled' } as object });
export const FullWidth = meta.story({ args: { fullWidth: true, label: 'Save payee' } as object });

// Every variant in every state, side by side. Hover, pressed and focus are forced
// with the pseudo-states addon on the inner <button>, so they can be inspected and
// edited (for example with Figma's point and edit) without hovering or clicking.
const VARIANTS = ['primary', 'secondary', 'ghost'] as const;
const label = (text: string) => `<span class="state-label">${text}</span>`;

export const States = meta.story({
  render: () => ({
    template: `
      <div class="states">
        <span></span>${['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'].map(label).join('')}
        ${VARIANTS.map(
          (v) => `
          ${label(v[0].toUpperCase() + v.slice(1))}
          <poc-button variant="${v}">Button</poc-button>
          <poc-button variant="${v}" id="${v}-hover">Button</poc-button>
          <poc-button variant="${v}" id="${v}-pressed">Button</poc-button>
          <poc-button variant="${v}" id="${v}-focus">Button</poc-button>
          <poc-button variant="${v}" [disabled]="true">Button</poc-button>`,
        ).join('')}
      </div>`,
    styles: [
      '.states { display: grid; grid-template-columns: 90px repeat(5, max-content); gap: 16px 24px; align-items: center; }',
      '.state-label { font-size: var(--font-size-sm); color: var(--color-text-muted); }',
    ],
  }),
  parameters: {
    controls: { disable: true },
    docs: { source: { transform: (code: string) => code } },
    pseudo: {
      hover: VARIANTS.map((v) => `#${v}-hover button`),
      active: VARIANTS.map((v) => `#${v}-pressed button`),
      focusVisible: VARIANTS.map((v) => `#${v}-focus button`),
    },
  },
});

import { argsToTemplate } from '@storybook/angular-vite';
import preview from '../../../.storybook/preview';
import { componentSnippet, stateArgType, stateTemplate, type InteractionState } from '../../../.storybook/states';
import { TextFieldComponent } from './text-field';

const FIELD_STATES: InteractionState[] = ['default', 'hover', 'focus'];

const meta = preview.meta({
  title: 'Components/Text field',
  component: TextFieldComponent,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['text', 'email', 'tel'] },
    inputMode: { control: 'inline-radio', options: ['text', 'numeric', 'decimal', 'email'] },
    // Internal, not part of the component's API.
    id: { table: { disable: true } },
    state: stateArgType(FIELD_STATES),
  } as object,
  args: { label: 'Payee name', placeholder: 'e.g. Jan Peeters', hint: '', error: '', disabled: false, value: '', state: 'default' } as object,
  // The state is a Storybook-only control: one field per state, only the selected one
  // shown (see .storybook/states.ts).
  render: (args) => {
    const { state, ...inputs } = args as typeof args & { state?: string };
    return {
      props: { ...inputs, state: state ?? 'default' },
      template: stateTemplate(FIELD_STATES, (cls) => `<poc-text-field ${cls} ${argsToTemplate(inputs)} />`),
    };
  },
  parameters: {
    docs: { source: { transform: (_code: string, { args }: { args: Record<string, unknown> }) => componentSnippet('poc-text-field', args) } },
  },
  // Keep the story's own styles (after this default, so a story can override it).
  decorators: [
    (story) => {
      const result = story();
      return { ...result, styles: [':host { display: block; max-width: 360px; }', ...(result.styles ?? [])] };
    },
  ],
});

export const Default = meta.story({});
export const WithHint = meta.story({ args: { label: 'Amount', placeholder: '0,00', hint: 'Max. € 2.500 per day', inputMode: 'decimal' } });
export const Error = meta.story({ args: { label: 'IBAN', value: 'BE00 1234', error: 'Enter a valid IBAN' } });
export const Disabled = meta.story({ args: { label: 'Reference', value: 'Read-only value', disabled: true } });

// All states side by side. Hover and focus are forced with the pseudo-states addon
// on the inner <input>, so they can be inspected and edited without touching the field.
export const States = meta.story({
  render: () => ({
    template: `
      <div class="states">
        <poc-text-field label="Default" placeholder="e.g. Jan Peeters" />
        <poc-text-field id="field-hover" label="Hover" placeholder="e.g. Jan Peeters" />
        <poc-text-field id="field-focus" label="Focus" placeholder="e.g. Jan Peeters" />
        <poc-text-field label="Error" value="BE00 1234" error="Enter a valid IBAN" />
        <poc-text-field label="Disabled" value="Read-only value" [disabled]="true" />
      </div>`,
    styles: [':host { max-width: 560px; }', '.states { display: grid; grid-template-columns: repeat(2, 260px); gap: 24px; }'],
  }),
  parameters: {
    controls: { disable: true },
    docs: { source: { transform: (code: string) => code } },
    pseudo: { hover: ['#field-hover input'], focus: ['#field-focus input'] },
  },
});

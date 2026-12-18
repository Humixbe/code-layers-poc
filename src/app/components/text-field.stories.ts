import preview from '../../../.storybook/preview';
import { TextFieldComponent } from './text-field';

const meta = preview.meta({
  title: 'Components/Text field',
  component: TextFieldComponent,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['text', 'email', 'tel'] },
    inputMode: { control: 'inline-radio', options: ['text', 'numeric', 'decimal', 'email'] },
  },
  args: { label: 'Payee name', placeholder: 'e.g. Jan Peeters', hint: '', error: '', disabled: false, value: '' },
  decorators: [(story) => ({ ...story(), styles: [':host { display: block; max-width: 360px; }'] })],
});

export const Default = meta.story({});
export const WithHint = meta.story({ args: { label: 'Amount', placeholder: '0,00', hint: 'Max. € 2.500 per day', inputMode: 'decimal' } });
export const Error = meta.story({ args: { label: 'IBAN', value: 'BE00 1234', error: 'Enter a valid IBAN' } });
export const Disabled = meta.story({ args: { label: 'Reference', value: 'Read-only value', disabled: true } });

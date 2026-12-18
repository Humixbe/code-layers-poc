import { argsToTemplate } from '@storybook/angular-vite';
import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { ButtonComponent } from './button';

const meta = preview.meta({
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    type: { control: 'inline-radio', options: ['button', 'submit'] },
  },
  args: { variant: 'primary', size: 'md', disabled: false, fullWidth: false, pressed: fn() },
  // The label is projected content (<poc-button>Label</poc-button>), not an input.
  render: (args) => {
    const { label, ...inputs } = args as typeof args & { label?: string };
    return {
      props: inputs,
      template: `<poc-button ${argsToTemplate(inputs)}>${label ?? 'Button'}</poc-button>`,
    };
  },
});

export const Primary = meta.story({ args: { label: 'Primary' } as object });
export const Secondary = meta.story({ args: { variant: 'secondary', label: 'Secondary' } as object });
export const Ghost = meta.story({ args: { variant: 'ghost', label: 'Ghost' } as object });
export const Small = meta.story({ args: { size: 'sm', label: 'Small' } as object });
export const Disabled = meta.story({ args: { disabled: true, label: 'Disabled' } as object });
export const FullWidth = meta.story({ args: { fullWidth: true, label: 'Save payee' } as object });

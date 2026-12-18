import { argsToTemplate } from '@storybook/angular-vite';
import preview from '../../../.storybook/preview';
import { componentSnippet } from '../../../.storybook/states';
import { AlertComponent } from './alert';

const meta = preview.meta({
  title: 'Components/Alert',
  component: AlertComponent,
  tags: ['autodocs'],
  argTypes: { tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] } },
  args: { tone: 'info', title: '' },
  // The message is projected content (<poc-alert>Message</poc-alert>), not an input.
  render: (args) => {
    const { message, ...inputs } = args as typeof args & { message?: string };
    return {
      props: inputs,
      template: `<poc-alert ${argsToTemplate(inputs)}>${message ?? 'Message'}</poc-alert>`,
      styles: [':host { display: block; max-width: 528px; }'],
    };
  },
  // "Show code": the component with its args, instead of Storybook's own snippet, which
  // can't resolve the projected message.
  parameters: {
    docs: { source: { type: 'code', transform: (_code: string, { args }: { args: Record<string, unknown> }) => componentSnippet('poc-alert', args, 'message') } },
  },
});

export const Info = meta.story({ args: { tone: 'info', title: 'Good to know', message: 'Transfers before 3 pm arrive today.' } as object });
export const Success = meta.story({ args: { tone: 'success', title: 'Payee saved', message: 'You can now send money to this payee.' } as object });
export const Warning = meta.story({ args: { tone: 'warning', message: 'Your session ends in 2 minutes.' } as object });
export const Error = meta.story({ args: { tone: 'error', title: 'Something went wrong', message: 'Try again in a few minutes.' } as object });

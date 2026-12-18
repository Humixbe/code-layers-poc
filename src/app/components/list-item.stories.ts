import { fn } from 'storybook/test';
import { argsToTemplate } from '@storybook/angular-vite';
import preview from '../../../.storybook/preview';
import { componentSnippet, stateArgType, stateTemplate, type InteractionState } from '../../../.storybook/states';
import { ListItemComponent } from './list-item';

const ITEM_STATES: InteractionState[] = ['default', 'hover', 'pressed', 'focus'];

const meta = preview.meta({
  title: 'Components/List item',
  component: ListItemComponent,
  tags: ['autodocs'],
  argTypes: { state: stateArgType(ITEM_STATES) } as object,
  args: { title: 'Current account', subtitle: '', initials: '', trailing: '', chevron: true, selected: fn(), state: 'default' } as object,
  // The state is a Storybook-only control: one item per state, only the selected one
  // shown (see .storybook/states.ts).
  render: (args) => {
    const { state, ...inputs } = args as typeof args & { state?: string };
    return {
      props: { ...inputs, state: state ?? 'default' },
      template: stateTemplate(ITEM_STATES, (cls) => `<poc-list-item ${cls} ${argsToTemplate(inputs)} />`),
    };
  },
  parameters: {
    docs: { source: { transform: (_code: string, { args }: { args: Record<string, unknown> }) => componentSnippet('poc-list-item', args) } },
  },
  // Keep the story's own styles (after this default, so a story can override it).
  decorators: [
    (story) => {
      const result = story();
      return { ...result, styles: [':host { display: block; max-width: 528px; }', ...(result.styles ?? [])] };
    },
  ],
});

export const Account = meta.story({ args: { subtitle: 'BE68 5390 0754 7034', trailing: '€ 1.245,30' } });
export const Transaction = meta.story({ args: { title: 'Jan Peeters', subtitle: 'Yesterday · Transfer', initials: 'JP', trailing: '-€ 45,00' } });
export const Navigation = meta.story({ args: { title: 'Settings' } });

// All states stacked as in a list. Hover, pressed and focus are forced with the
// pseudo-states addon on the inner <button>.
export const States = meta.story({
  render: () => ({
    template: `
      <div class="card">
        <poc-list-item title="Default" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
        <poc-list-item id="item-hover" title="Hover" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
        <poc-list-item id="item-pressed" title="Pressed" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
        <poc-list-item id="item-focus" title="Focus" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
      </div>`,
    styles: ['.card { display: block; max-width: 528px; border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }'],
  }),
  parameters: {
    controls: { disable: true },
    docs: { source: { transform: (code: string) => code } },
    pseudo: { hover: ['#item-hover button'], active: ['#item-pressed button'], focusVisible: ['#item-focus button'] },
  },
});

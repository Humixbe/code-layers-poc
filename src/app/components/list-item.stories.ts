import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { ListItemComponent } from './list-item';

const meta = preview.meta({
  title: 'Components/List item',
  component: ListItemComponent,
  tags: ['autodocs'],
  args: { title: 'Current account', subtitle: '', initials: '', trailing: '', chevron: true, selected: fn() },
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

// All states stacked as in a list. Hover and focus are forced with the
// pseudo-states addon on the inner <button>.
export const States = meta.story({
  render: () => ({
    template: `
      <div class="card">
        <poc-list-item title="Default" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
        <poc-list-item id="item-hover" title="Hover" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
        <poc-list-item id="item-focus" title="Focus" subtitle="BE68 5390 0754 7034" trailing="€ 1.245,30" />
      </div>`,
    styles: ['.card { display: block; max-width: 528px; border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }'],
  }),
  parameters: {
    controls: { disable: true },
    pseudo: { hover: ['#item-hover button'], focusVisible: ['#item-focus button'] },
  },
});

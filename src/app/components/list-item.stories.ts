import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { ListItemComponent } from './list-item';

const meta = preview.meta({
  title: 'Components/List item',
  component: ListItemComponent,
  tags: ['autodocs'],
  args: { title: 'Current account', subtitle: '', initials: '', trailing: '', chevron: true, selected: fn() },
  decorators: [(story) => ({ ...story(), styles: [':host { display: block; max-width: 528px; }'] })],
});

export const Account = meta.story({ args: { subtitle: 'BE68 5390 0754 7034', trailing: '€ 1.245,30' } });
export const Transaction = meta.story({ args: { title: 'Jan Peeters', subtitle: 'Yesterday · Transfer', initials: 'JP', trailing: '-€ 45,00' } });
export const Navigation = meta.story({ args: { title: 'Settings' } });

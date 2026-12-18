import { Component, input, output } from '@angular/core';

@Component({
  selector: 'poc-list-item',
  template: `
    <button type="button" class="item" (click)="selected.emit()">
      @if (initials()) {
        <span class="avatar" aria-hidden="true">{{ initials() }}</span>
      }
      <span class="text">
        <span class="title">{{ title() }}</span>
        @if (subtitle()) {
          <span class="subtitle">{{ subtitle() }}</span>
        }
      </span>
      @if (trailing()) {
        <span class="trailing" [class.negative]="trailing().startsWith('-')">{{ trailing() }}</span>
      }
      @if (chevron()) {
        <span class="chevron" aria-hidden="true">›</span>
      }
    </button>
  `,
  styles: `
    :host { display: block; }
    :host + :host .item { border-top: 1px solid var(--color-border); }

    .item {
      font: inherit;
      color: inherit;
      width: 100%;
      display: flex;
      align-items: center;
      gap: var(--space-3);
      min-height: 64px;
      padding: var(--space-3) var(--space-4);
      background: var(--color-surface);
      border: 0;
      text-align: left;
      cursor: pointer;
    }
    .item:hover { background: var(--color-surface-alt); }
    .item:active { background: var(--color-surface-pressed); }
    .item:focus-visible { outline: 3px solid var(--color-info); outline-offset: -3px; }

    .avatar {
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--color-brand-subtle);
      color: var(--color-brand);
      font-weight: 700;
      font-size: var(--font-size-sm);
      display: grid;
      place-items: center;
    }
    .text { flex: 1; display: flex; flex-direction: column; min-width: 0; }
    .title { font-weight: 600; }
    .subtitle { font-size: var(--font-size-sm); color: var(--color-text-muted); }
    .trailing { font-weight: 600; font-variant-numeric: tabular-nums; }
    .trailing.negative { color: var(--color-error); }
    .chevron { font-size: 22px; color: var(--color-text-muted); }
  `,
})
export class ListItemComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly initials = input('');
  readonly trailing = input('');
  readonly chevron = input(true);

  readonly selected = output<void>();
}

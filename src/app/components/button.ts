import { Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'sm';

@Component({
  selector: 'poc-button',
  template: `
    <button
      [class]="classes()"
      [disabled]="disabled()"
      [attr.type]="type()"
      (click)="pressed.emit()"
    >
      <ng-content />
    </button>
  `,
  styles: `
    :host { display: inline-block; }
    :host(.full) { display: block; }

    button {
      font: inherit;
      font-weight: 600;
      border-radius: var(--radius-pill);
      border: 1.5px solid transparent;
      cursor: pointer;
      width: 100%;
      transition: background-color 120ms ease, border-color 120ms ease;
    }
    .md { min-height: 48px; padding: 0 var(--space-6); font-size: var(--font-size-md); }
    .sm { min-height: 36px; padding: 0 var(--space-4); font-size: var(--font-size-sm); }

    .primary { background: var(--color-brand); color: #fff; }
    .primary:hover:not(:disabled) { background: var(--color-brand-hover); }
    .primary:active:not(:disabled) { background: var(--color-brand-pressed); }

    .secondary { background: var(--color-surface); color: var(--color-brand); border-color: var(--color-brand); }
    .secondary:hover:not(:disabled) { background: var(--color-brand-subtle); }
    .secondary:active:not(:disabled) { background: var(--color-brand-subtle-pressed); }

    .ghost { background: transparent; color: var(--color-brand); }
    .ghost:hover:not(:disabled) { background: var(--color-brand-subtle); }
    .ghost:active:not(:disabled) { background: var(--color-brand-subtle-pressed); }

    button:disabled { opacity: 0.4; cursor: not-allowed; }
    button:focus-visible { outline: 3px solid var(--color-info); outline-offset: 2px; }
  `,
  host: { '[class.full]': 'fullWidth()' },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input(false);
  readonly fullWidth = input(false);
  readonly type = input<'button' | 'submit'>('button');

  readonly pressed = output<void>();

  protected readonly classes = computed(() => `${this.variant()} ${this.size()}`);
}

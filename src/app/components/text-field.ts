import { Component, input, model } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'poc-text-field',
  template: `
    <label [attr.for]="id">{{ label() }}</label>
    <input
      [id]="id"
      [attr.type]="type()"
      [attr.inputmode]="inputMode()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [value]="value()"
      [class.invalid]="!!error()"
      [attr.aria-invalid]="!!error()"
      [attr.aria-describedby]="error() || hint() ? id + '-msg' : null"
      (input)="value.set($any($event.target).value)"
    />
    @if (error()) {
      <p class="msg error" [id]="id + '-msg'">{{ error() }}</p>
    } @else if (hint()) {
      <p class="msg" [id]="id + '-msg'">{{ hint() }}</p>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: var(--space-1); }

    label { font-size: var(--font-size-sm); font-weight: 600; color: var(--color-text); }

    input {
      font: inherit;
      min-height: 48px;
      padding: 0 var(--space-4);
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: var(--color-surface);
      color: var(--color-text);
    }
    input::placeholder { color: var(--color-text-muted); }
    /* Same specificity on purpose: the later state wins (focus over hover, error and disabled over both). */
    input:hover { border-color: var(--color-border-hover); }
    input:focus { outline: none; border-color: var(--color-brand); box-shadow: 0 0 0 3px var(--color-brand-subtle); }
    input.invalid { border-color: var(--color-error); }
    input:disabled { border-color: var(--color-border); background: var(--color-surface-alt); color: var(--color-text-muted); }

    .msg { margin: 0; font-size: var(--font-size-sm); color: var(--color-text-muted); }
    .msg.error { color: var(--color-error); }
  `,
})
export class TextFieldComponent {
  readonly label = input.required<string>();
  readonly placeholder = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly disabled = input(false);
  readonly type = input<'text' | 'email' | 'tel'>('text');
  readonly inputMode = input<'text' | 'numeric' | 'decimal' | 'email'>('text');
  readonly value = model('');

  protected readonly id = `poc-text-field-${nextId++}`;
}

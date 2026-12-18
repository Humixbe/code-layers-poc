import { Component, computed, input } from '@angular/core';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

const ICONS: Record<AlertTone, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  error: '×',
};

@Component({
  selector: 'poc-alert',
  template: `
    <div class="alert" [class]="tone()" [attr.role]="tone() === 'error' ? 'alert' : 'status'">
      <span class="icon" aria-hidden="true"><span>{{ icon() }}</span></span>
      <div class="body">
        @if (title()) {
          <p class="title">{{ title() }}</p>
        }
        <p class="text"><ng-content /></p>
      </div>
    </div>
  `,
  styles: `
    .alert {
      display: flex;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      border-left: 4px solid currentColor;
    }
    .info { color: var(--color-purple); background: var(--color-purple-bg); }
    .success { color: var(--color-success); background: var(--color-success-bg); }
    .warning { color: var(--color-warning); background: var(--color-warning-bg); }
    .error { color: var(--color-error); background: var(--color-error-bg); }

    .icon {
      flex: none;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: currentColor;
      display: grid;
      place-items: center;
      font-size: 13px;
      font-weight: 700;
    }
    .icon > span { color: #fff; }

    .body { display: flex; flex-direction: column; gap: 2px; color: var(--color-text); }
    .title { margin: 0; font-weight: 600; }
    .text { margin: 0; font-size: var(--font-size-sm); }
  `,
})
export class AlertComponent {
  readonly tone = input<AlertTone>('info');
  readonly title = input('');

  protected readonly icon = computed(() => ICONS[this.tone()]);
}

import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { AlertComponent } from './components/alert';
import { ButtonComponent } from './components/button';
import { ListItemComponent } from './components/list-item';
import { TextFieldComponent } from './components/text-field';

/**
 * Which part of the app is shown.
 * - 'all': the full showcase with tabs (default)
 * - one component or the flow on its own, for a Figma code layer per page
 *
 * Chosen by the URL hash (e.g. #/button) or, for Figma code layers, by
 * public/view.json, which .figma/make/dev writes from the POC_VIEW variable.
 */
export type View = 'all' | 'button' | 'text-field' | 'alert' | 'list-item' | 'flow';
const VIEWS: readonly View[] = ['all', 'button', 'text-field', 'alert', 'list-item', 'flow'];

type Tab = 'components' | 'flow';

function viewFromHash(): View | null {
  const value = location.hash.replace(/^#\/?/, '');
  return (VIEWS as readonly string[]).includes(value) ? (value as View) : null;
}

@Component({
  selector: 'app-root',
  imports: [NgTemplateOutlet, AlertComponent, ButtonComponent, ListItemComponent, TextFieldComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly view = signal<View>(viewFromHash() ?? 'all');
  protected readonly tab = signal<Tab>('components');

  // State for the "hybrid flow" demo screen
  protected readonly payeeName = signal('');
  protected readonly iban = signal('');
  protected readonly submitted = signal(false);

  protected readonly ibanError = computed(() => {
    if (!this.submitted()) return '';
    const clean = this.iban().replace(/\s/g, '');
    return /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/i.test(clean) ? '' : 'Enter a valid IBAN, e.g. BE68 5390 0754 7034';
  });

  protected readonly nameError = computed(() =>
    this.submitted() && !this.payeeName().trim() ? 'Enter the name of the payee' : '',
  );

  protected readonly success = computed(
    () => this.submitted() && !this.ibanError() && !this.nameError(),
  );

  constructor() {
    window.addEventListener('hashchange', () => this.view.set(viewFromHash() ?? 'all'));

    // No hash: use the default view of this code layer, if one was configured.
    if (!viewFromHash()) {
      fetch('view.json', { cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : null))
        .then((config: { view?: string } | null) => {
          if (config?.view && (VIEWS as readonly string[]).includes(config.view)) {
            this.view.set(config.view as View);
          }
        })
        .catch(() => undefined);
    }
  }

  protected save(): void {
    this.submitted.set(true);
  }

  protected reset(): void {
    this.payeeName.set('');
    this.iban.set('');
    this.submitted.set(false);
  }
}

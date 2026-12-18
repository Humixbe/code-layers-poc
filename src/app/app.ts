import { Component, computed, signal } from '@angular/core';
import { AlertComponent } from './components/alert';
import { ButtonComponent } from './components/button';
import { ListItemComponent } from './components/list-item';
import { TextFieldComponent } from './components/text-field';

type View = 'components' | 'flow';

@Component({
  selector: 'app-root',
  imports: [AlertComponent, ButtonComponent, ListItemComponent, TextFieldComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly view = signal<View>('components');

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

  protected save(): void {
    this.submitted.set(true);
  }

  protected reset(): void {
    this.payeeName.set('');
    this.iban.set('');
    this.submitted.set(false);
  }
}

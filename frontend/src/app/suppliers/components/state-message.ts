import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

export type StateKind = 'loading' | 'empty' | 'no-matches' | 'failed' | 'not-found';

/** Loading, empty, no-matches, failed and not-found messages for the list and supplier pages. */
@Component({
  selector: 'app-state-message',
  imports: [RouterLink],
  template: `
    @switch (kind()) {
      @case ('loading') {
        <p class="state" role="status">{{ text() }}</p>
      }
      @case ('empty') {
        <div class="state">
          <p>{{ text() }}</p>
          <a class="button" routerLink="/suppliers/new">Add supplier</a>
        </div>
      }
      @case ('no-matches') {
        <div class="state">
          <p>{{ text() }}</p>
          <button type="button" (click)="clear.emit()">Clear</button>
        </div>
      }
      @case ('failed') {
        <div class="state">
          <p>{{ text() }}</p>
          @if (detail()) {
            <p>{{ detail() }}</p>
          }
          <button type="button" (click)="retry.emit()">Retry</button>
        </div>
      }
      @case ('not-found') {
        <div class="state">
          <p>{{ text() }}</p>
          <a routerLink="/suppliers">Back to suppliers</a>
        </div>
      }
    }
  `,
})
export class StateMessage {
  readonly kind = input.required<StateKind>();
  readonly text = input.required<string>();
  readonly detail = input<string>('');
  readonly retry = output<void>();
  readonly clear = output<void>();
}

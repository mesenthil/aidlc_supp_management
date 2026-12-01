import { Component, input, output } from '@angular/core';
import { BannerType } from '../services/notification.service';

/** Success banners are a polite status; failure banners are an assertive alert. Prefix text keeps meaning without colour. */
@Component({
  selector: 'app-banner',
  template: `
    @if (type() === 'success') {
      <div class="banner banner-success" role="status">
        <span><strong>Success:</strong> {{ text() }}</span>
        <button type="button" class="link-button" (click)="dismiss.emit()" aria-label="Dismiss message">
          Dismiss
        </button>
      </div>
    } @else {
      <div class="banner banner-failure" role="alert">
        <span><strong>Error:</strong> {{ text() }}</span>
        <button type="button" class="link-button" (click)="dismiss.emit()" aria-label="Dismiss message">
          Dismiss
        </button>
      </div>
    }
  `,
})
export class Banner {
  readonly type = input.required<BannerType>();
  readonly text = input.required<string>();
  readonly dismiss = output<void>();
}

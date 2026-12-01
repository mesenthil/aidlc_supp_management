import { Injectable, signal } from '@angular/core';

export type BannerType = 'success' | 'failure';

export interface BannerMessage {
  type: BannerType;
  text: string;
}

/**
 * Holds the one current banner. It lives at root level so a success banner set before a
 * route change (create, delete) is still shown by the next page. Pages clear it when the
 * user starts the next action; a newer message replaces the old one.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly banner = signal<BannerMessage | null>(null);

  success(text: string): void {
    this.banner.set({ type: 'success', text });
  }

  failure(text: string): void {
    this.banner.set({ type: 'failure', text });
  }

  clear(): void {
    this.banner.set(null);
  }
}

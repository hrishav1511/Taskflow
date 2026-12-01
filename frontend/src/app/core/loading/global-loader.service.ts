import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalLoaderService {
  private readonly currentMessage = signal<string | null>(null);

  readonly message = this.currentMessage.asReadonly();
  readonly isVisible = computed(() => this.currentMessage() !== null);

  start(message = 'Loading...'): void {
    this.currentMessage.set(message.trim() || 'Loading...');
  }

  stop(): void {
    this.currentMessage.set(null);
  }
}

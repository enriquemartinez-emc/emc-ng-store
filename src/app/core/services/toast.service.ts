import { Injectable, signal } from '@angular/core';

export interface Toast {
  message: string;
  type: 'success' | 'danger' | 'info';
  delay?: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);

  show(message: string, type: Toast['type'] = 'success') {
    const toast: Toast = { message, type };
    this.toasts.update((t) => [...t, toast]);
  }

  remove(toast: Toast) {
    this.toasts.update((t) => t.filter((item) => item !== toast));
  }
}

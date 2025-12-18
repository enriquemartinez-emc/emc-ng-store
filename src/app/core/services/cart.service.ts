import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '@core/models';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'ng_cart_state';

  private cartItems = signal<CartItem[]>(this.loadFromStorage());

  items = this.cartItems.asReadonly();

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cartItems()));
    });
  }

  private loadFromStorage(): CartItem[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  count = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  total = computed(() =>
    this.cartItems().reduce(
      (acc, item) => acc + (item.price ?? 0) * item.quantity,
      0
    )
  );

  addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existing = items.find((i) => i.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  removeItem(id: number) {
    this.cartItems.update((items) => {
      return items.filter((item) => item.id !== id);
    });
  }

  clearCart() {
    this.cartItems.set([]);
  }
}

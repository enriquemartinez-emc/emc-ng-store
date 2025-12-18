import { Component, inject } from '@angular/core';
import { NgbActiveOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { CartService } from '@core/services/cart.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <div class="offcanvas-header border-bottom">
      <h5 class="offcanvas-title uppercase">Shopping Bag</h5>
      <button
        type="button"
        class="btn-close"
        (click)="activeOffcanvas.dismiss()"
      ></button>
    </div>
    <div class="offcanvas-body">
      @for (item of cart.items(); track item.id) {
      <div class="d-flex gap-3 mb-3 pb-3 border-bottom align-items-center">
        <img
          [src]="item.image"
          class="img-thumbnail"
          style="width: 60px; height: 60px; object-fit: contain"
        />
        <div class="flex-grow-1">
          <h6 class="mb-0 small fw-bold">{{ item.title }}</h6>
          <span class="text-muted small">
            {{ item.quantity }} x {{ item.price | currency }}
          </span>
        </div>
        <button class="btn border-0" (click)="cart.removeItem(item.id!)">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
      } @empty {
      <div class="text-center py-5">
        <i class="bi bi-bag-x display-1 text-muted"></i>
        <p class="mt-3">Your bag is empty.</p>
      </div>
      }
    </div>
    @if (cart.items().length > 0) {
    <div class="offcanvas-footer p-3 border-top">
      <div class="d-flex justify-content-between mb-3 fw-bold">
        <span>Total</span>
        <span>{{ cart.total() | currency }}</span>
      </div>
      <button
        class="btn btn-primary w-100 py-2"
        routerLink="/checkout"
        (click)="activeOffcanvas.close()"
      >
        Proceed to Checkout
      </button>
    </div>
    }
  `,
})
export class CartDrawerComponent {
  activeOffcanvas = inject(NgbActiveOffcanvas);
  cart = inject(CartService);
}

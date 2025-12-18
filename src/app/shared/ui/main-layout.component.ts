import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import {
  NgbOffcanvas,
  NgbCollapseModule,
  NgbDropdownModule,
} from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '@core/services/auth.service';
import { CartService } from '@core/services/cart.service';
import { CartDrawerComponent } from './cart-drawer.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgbCollapseModule,
    NgbDropdownModule,
  ],
  template: `
    <nav
      class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top"
    >
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/">LUXURY STORE</a>

        <button
          class="navbar-toggler"
          type="button"
          (click)="isMenuCollapsed = !isMenuCollapsed"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div [ngbCollapse]="isMenuCollapsed" class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a
                class="nav-link"
                routerLink="/products"
                routerLinkActive="active"
                >Shop</a
              >
            </li>
          </ul>

          <div class="d-flex align-items-center gap-3">
            @if (auth.isAuthenticated()) {
            <div ngbDropdown class="d-inline-block">
              <button
                class="btn btn-outline-light btn-sm dropdown-toggle"
                ngbDropdownToggle
              >
                {{ auth.currentUser()?.username }}
              </button>
              <div ngbDropdownMenu>
                <button ngbDropdownItem routerLink="/checkout">
                  My Orders
                </button>
                <button ngbDropdownItem (click)="auth.logout()">Logout</button>
              </div>
            </div>
            } @else {
            <a class="btn btn-primary" routerLink="/login">Login</a>
            }

            <button
              class="btn btn-primary position-relative"
              (click)="openCart()"
            >
              <i class="bi bi-bag" style="font-size: 1.5rem;"></i>
              @if (cart.count() > 0) {
              <span
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {{ cart.count() }}
              </span>
              }
            </button>
          </div>
        </div>
      </div>
    </nav>

    <main class="container py-4">
      <router-outlet />
    </main>
  `,
})
export class MainLayoutComponent {
  auth = inject(AuthService);
  cart = inject(CartService);
  private offcanvasService = inject(NgbOffcanvas);

  isMenuCollapsed = true;

  openCart() {
    this.offcanvasService.open(CartDrawerComponent, { position: 'end' });
  }
}

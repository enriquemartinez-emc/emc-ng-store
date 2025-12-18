import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { ProductService } from '@core/services/product.service';
import { ProductCardComponent } from '@shared/ui/product-card.component';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap';
import { CartService } from '@core/services/cart.service';
import { httpResource } from '@angular/common/http';
import { ProductUI } from '@core/models';
import { environment } from '@env/environment';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent, NgbAlertModule, FormsModule],
  template: `
    <div class="container py-5">
      <h2 class="mb-4">Our Products</h2>

      <div class="row mb-5 justify-content-center">
        <div class="col-md-6">
          <div class="input-group shadow-sm">
            <span class="input-group-text border-end-0 text-muted">
              <i class="bi bi-search"></i>
            </span>
            <input
              type="text"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              placeholder="Ex. Backpack"
              class="form-control shadow-none"
              aria-label="Search products"
            />

            @if (searchQuery()) {
            <button
              class="btn btn-white border-start-0 text-muted"
              (click)="searchQuery.set('')"
            >
              <i class="bi bi-x-lg"></i>
            </button>
            }
          </div>

          @if (searchQuery()) {
          <p class="small text-muted mt-2 ms-2">
            Showing results for "
            <span class="fw-bold">
              {{ searchQuery() }}
            </span>
            "
          </p>
          }
        </div>
      </div>

      @if (isLoading()) {
      <div class="d-flex justify-content-center my-5">
        <div class="spinner-border text-primary" role="status"></div>
      </div>
      } @else if (error()) {
      <ngb-alert [dismissible]="false" type="danger">
        Error loading products. Please try again later.
      </ngb-alert>
      } @else {
      <div class="row g-4">
        @for (product of filteredProducts(); track product.id) {
        <div class="col-12 col-md-6 col-lg-4 col-xl-3">
          <app-product-card
            [product]="product"
            (addToCart)="handleAddToCart($event)"
          />
        </div>
        } @empty {
        <p>No products found.</p>
        }
      </div>
      }
    </div>
  `,
})
export class ProductListComponent {
  private productService = inject(ProductService);
  private toastService = inject(ToastService);
  cartService = inject(CartService);

  pageSize = 8;
  displayLimit = signal(8);

  productsResource = httpResource<ProductUI[]>(
    () => `${environment.apiUrl}/products?limit=${this.displayLimit()}`
  );

  category = input<string>();
  searchQuery = signal('');

  debouncedSearch = toSignal(
    toObservable(this.searchQuery).pipe(
      debounceTime(300),
      distinctUntilChanged()
    ),
    { initialValue: '' }
  );

  products = this.productService.productsResource.value;
  isLoading = this.productService.productsResource.isLoading;
  error = this.productService.productsResource.error;

  filteredProducts = linkedSignal({
    source: () => ({
      category: this.category(),
      query: this.debouncedSearch(),
    }),
    computation: (selection) => {
      let list = this.products() ?? [];

      if (selection.category) {
        list = list.filter((p) => p.category === selection.category);
      }

      if (selection.query) {
        list = list.filter((product) =>
          product.title!.toLowerCase().includes(selection.query.toLowerCase())
        );
      }

      return list;
    },
  });

  handleAddToCart(product: ProductUI) {
    this.cartService.addToCart(product);
    this.toastService.show(`${product.title} added to cart!`, 'success');
  }
}

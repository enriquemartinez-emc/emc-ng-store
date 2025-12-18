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

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent, NgbAlertModule],
  template: `
    <div class="container py-5">
      <h2 class="mb-4">Our Products</h2>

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
        @for (product of products(); track product.id) {
        <div class="col-12 col-md-6 col-lg-4 col-xl-3">
          <app-product-card
            [product]="product"
            (addToCart)="cartService.addToCart($event)"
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

  onSearch(query: string) {
    this.searchQuery.set(query);
  }

  selectedCategory = signal<string | null>(null);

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
}

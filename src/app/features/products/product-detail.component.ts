import { Component, inject, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ProductUI } from '@core/models/';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { NgbRatingModule } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '@env/environment';
import { CartService } from '@core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, TitleCasePipe, NgbRatingModule],
  template: `
    <div class="container py-5">
      @if (isLoading()) {
      <div class="text-center my-5">
        <div class="spinner-grow text-primary"></div>
      </div>
      } @else if (product(); as product) {
      <div class="row g-5">
        <div class="col-md-6">
          <div class="p-4 bg-white rounded shadow-sm">
            <img
              [src]="product.image"
              class="img-fluid mx-auto d-block"
              [alt]="product.title"
              style="max-height: 500px;"
            />
          </div>
        </div>
        <div class="col-md-6">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item text-primary">
                {{ product.category | titlecase }}
              </li>
            </ol>
          </nav>
          <h1 class="display-5 fw-bold">{{ product.title }}</h1>
          <div class="d-flex align-items-center mb-3">
            <ngb-rating
              [rate]="product.rating.rate"
              [readonly]="true"
              [max]="5"
              class="text-warning fs-4"
            />
            <span class="ms-2 text-muted"
              >({{ product.rating.count }} reviews)</span
            >
          </div>
          <h2 class="text-primary mb-4">{{ product.price | currency }}</h2>
          <p class="lead mb-4 text-secondary">{{ product.description }}</p>
          <button
            class="btn btn-primary btn-lg px-5 shadow-sm"
            (click)="cartService.addToCart(product)"
          >
            Add to Cart
          </button>
        </div>
      </div>
      }
    </div>
  `,
})
export class ProductDetailComponent {
  id = input.required<string>();
  cartService = inject(CartService);

  productResource = httpResource<ProductUI>(
    () => `${environment.apiUrl}/products/${this.id()}`
  );

  product = this.productResource.value;
  isLoading = this.productResource.isLoading;
}

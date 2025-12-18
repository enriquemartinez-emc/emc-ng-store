import { Component, input, output } from '@angular/core';
import { ProductUI } from '@core/models/';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgbRatingModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, TitleCasePipe, RouterLink, NgbRatingModule],
  template: `
    <a
      [routerLink]="['/products', product().id]"
      class="text-decoration-none text-inherit"
    >
      <div class="card h-100 shadow border-0">
        <img
          [src]="product().image"
          class="card-img-top p-3"
          [alt]="product().title"
          style="height: 200px; object-fit: contain;"
        />
        <div class="card-body d-flex flex-column">
          <h6 class="text-muted mb-1">{{ product().category | titlecase }}</h6>
          <h5 class="card-title text-truncate">{{ product().title }}</h5>
          <p class="card-text fw-bold fs-4">{{ product().price | currency }}</p>
          <div class="d-flex align-items-center mb-3">
            <ngb-rating
              [rate]="product().rating.rate"
              [readonly]="true"
              [max]="5"
              class="text-warning fs-4"
            />
            <span class="ms-2 text-muted">
              ({{ product().rating.count }} reviews)
            </span>
          </div>

          <button
            (click)="handleAddToCart($event)"
            class="btn btn-primary mt-auto"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </a>
  `,
})
export class ProductCardComponent {
  product = input.required<ProductUI>();
  addToCart = output<ProductUI>();

  handleAddToCart(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();

    this.addToCart.emit(this.product());
  }
}

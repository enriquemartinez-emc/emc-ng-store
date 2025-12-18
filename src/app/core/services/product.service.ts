import { inject, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ProductUI } from '@core/models';
import { API_URL } from '@app/app.config';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly baseUrl = inject(API_URL);

  productsResource = httpResource<ProductUI[]>(
    () => `${this.baseUrl}/products`
  );

  categoriesResource = httpResource<string[]>(
    () => `${this.baseUrl}/products/categories`
  );

  getProductsByCategory(category: string) {
    return httpResource<ProductUI[]>(
      () => `${this.baseUrl}/products/category/${category}`
    );
  }
}

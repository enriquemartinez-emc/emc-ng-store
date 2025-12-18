export * from './models';
import { Product } from './models';

export type ProductUI = Product & {
  rating: { rate: number; count: number }; // Openapi spec doesn't contain this
};

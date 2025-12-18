import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CartService } from '@core/services/cart.service';
import { ToastService } from '@core/services/toast.service';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="container py-5">
      <div class="row g-5">
        <div class="col-md-4 order-md-last">
          <div class="card bg-light border-0 shadow-sm p-3">
            <h5>Summary for {{ formValue().fullName || 'Guest' }}</h5>
            <p class="small text-muted">
              Shipping to: {{ formValue().address || '...' }}
            </p>
          </div>
        </div>

        <div class="col-md-8">
          <form
            [formGroup]="checkoutForm"
            (submit)="$event.preventDefault(); onCheckout()"
          >
            <div class="mb-3">
              <label class="form-label">Full Name</label>
              <input
                type="text"
                class="form-control"
                formControlName="fullName"
                [class.is-invalid]="
                  checkoutForm.controls.fullName.invalid &&
                  checkoutForm.controls.fullName.touched
                "
              />

              @if (checkoutForm.controls.fullName.errors?.['required'] &&
              checkoutForm.controls.fullName.touched) {
              <div class="invalid-feedback">Name is required</div>
              }
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input
                type="email"
                class="form-control"
                formControlName="email"
                [class.is-invalid]="
                  checkoutForm.controls.email.invalid &&
                  checkoutForm.controls.email.touched
                "
              />
            </div>

            <div class="mb-3">
              <label class="form-label">Address</label>
              <textarea
                class="form-control"
                formControlName="address"
                rows="3"
              ></textarea>
            </div>

            <button
              class="btn btn-primary w-100 py-3 mt-4 shadow"
              type="submit"
              [disabled]="isSubmitting()"
            >
              @if (isSubmitting()) {
              <span class="spinner-border spinner-border-sm me-2"></span>
              Processing... } @else { Place Order }
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class CheckoutComponent {
  private formBuilder = inject(NonNullableFormBuilder);
  private cartService = inject(CartService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  checkoutForm = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required]],
  });

  formValue = toSignal(this.checkoutForm.valueChanges, {
    initialValue: this.checkoutForm.getRawValue(),
  });

  isSubmitting = signal(false);

  async onCheckout() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      this.toastService.show(
        `Order confirmed for ${this.checkoutForm.controls.fullName.value}`
      );
      this.cartService.clearCart();
      this.router.navigate(['/']);
    } catch (e) {
      this.toastService.show('Checkout failed', 'danger');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}

import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { ButtonComponent } from "../../../components/button.component/button.component";
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [ButtonComponent],
  template: `
    <div class="bg-white shadow-md rounded-xl p-6 flex gap-4 items-center">
      <img [src]="item().image"  class="w-50 h-50 object-contain" />
      <div class="flex flex-col">
        <span class="text-md font-bold">{{ item().title }}</span>
        <span class="text-sm">{{'$' + item().price}}</span>
      </div>
      <div class="flex-1"></div>
      <app-button [label]="'Remove'" (buttonClicked)="removeItem(item().id)"></app-button>
    </div>
  `,
  styles: ``,
})
export class CartItemComponent {
  item = input.required<Product>();
  cartService = inject(CartService);

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }

}

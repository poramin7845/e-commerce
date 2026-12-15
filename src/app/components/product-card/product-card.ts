import { Component, Input } from '@angular/core';
import { Product } from '../../type/product';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatButtonModule,RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCardComponent {
@Input() product!:Product;
}

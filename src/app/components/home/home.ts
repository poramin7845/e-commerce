import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CustomerService } from '../../services/customer';
import { Product } from '../../type/product';
import { MatButtonModule } from '@angular/material/button';
import { ProductCardComponent } from '../product-card/product-card';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatButtonModule,ProductCardComponent,CarouselModule,RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomeComponent {
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    nav: true
  }
  customerService = inject(CustomerService);
  newProducts: Product[] = [];
  featuredProducts: Product[] = [];
  bannerImage:Product[]=[];
  private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.customerService.getNewProducts().subscribe(result => {
      this.newProducts = result;
      console.log(this.newProducts);
      this.bannerImage.push(...result);
      this.cdr.markForCheck();
    });
    this.customerService.getFeaturedProducts().subscribe(result => {
      this.featuredProducts = result;
      console.log(this.featuredProducts);
      this.bannerImage.push(...result);
      this.cdr.markForCheck();
    });
  }
}

import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgFor, NgIf } from '@angular/common';
import { Product } from '../../../type/product';
import { ProductService } from '../../../services/product';
import { MatSelectModule } from '@angular/material/select';


@Component({
  imports: [RouterLink, MatButtonModule, NgFor, NgIf, MatSelectModule],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export class ProductComponent {
  displayedColumns: string[] = ['id', 'name','shortDescription','price','discount', 'action'];
  products: Product[] = [];
  productService = inject(ProductService);
  private readonly cdr = inject(ChangeDetectorRef);
  filterText = '';

    get filteredProducts(): Product[] {
      const filter = this.filterText.trim().toLowerCase();
      if (!filter) {
        return this.products;
      }
  
      return this.products.filter((product) =>
        product.name.toLowerCase().includes(filter) ||
        product._id.toLowerCase().includes(filter)
      );
    }
    setFilter(value: string) {
      this.filterText = value;
    }
  ngOnInit() {
    this.getServerData();
  }
  private getServerData() {
    this.productService.getProducts().subscribe((result) => {
      console.log(result);
      this.products = result;
      this.cdr.markForCheck();
    });
  }

 delete(id: string){
    this.productService.deleteProductById(id).subscribe((_result:any) => {
      alert("Product deleted successfully");
      this.getServerData();
    });
  }
}

import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { BrandService } from '../../../services/brand';
import { Brand } from '../../../type/brand';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgFor, NgIf } from '@angular/common';

@Component({
  imports: [RouterLink, MatButtonModule, NgFor, NgIf],
  selector: 'app-brands',
  styleUrl: './brands.scss',
  templateUrl: './brands.html',
})
export class BrandsComponent {
  displayedColumns: string[] = ['id', 'name', 'action'];
  brands: Brand[] = [];
  brandService = inject(BrandService);
  private readonly cdr = inject(ChangeDetectorRef);
  filterText = '';

  get filteredBrands(): Brand[] {
    const filter = this.filterText.trim().toLowerCase();
    if (!filter) {
      return this.brands;
    }

    return this.brands.filter((category) =>
      category.name.toLowerCase().includes(filter) ||
      category._id.toLowerCase().includes(filter)
    );
  }
  setFilter(value: string) {
    this.filterText = value;
  }
  ngOnInit() {
    this.getServerData();
  }
  private getServerData() {
    this.brandService.getBrands().subscribe((result) => {
      console.log(result);
      this.brands = result;
      this.cdr.markForCheck();
    });
  }
  delete(id: string) {
    this.brandService.deleteBrandById(id).subscribe((_result: any) => {
      alert("Brand deleted successfully");
      this.getServerData();
    });
  }
}

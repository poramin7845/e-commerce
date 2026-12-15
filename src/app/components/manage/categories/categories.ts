import {  ChangeDetectorRef, Component, inject  } from '@angular/core';
import { CategoryService } from '../../../services/category';
import { Category } from '../../../type/category';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgFor, NgIf } from '@angular/common';

@Component({
  imports: [ RouterLink, MatButtonModule,NgFor,NgIf

  ],
  selector: 'app-categories',
  styleUrl: './categories.scss',
  templateUrl: './categories.html',
  
})
export class CategoriesComponent {
  displayedColumns: string[] = ['id', 'name', 'action'];
  categories: Category[] = [];
  filterText = '';
  categoryService = inject(CategoryService);
  private readonly cdr = inject(ChangeDetectorRef);

  get filteredCategories(): Category[] {
    const filter = this.filterText.trim().toLowerCase();
    if (!filter) {
      return this.categories;
    }

    return this.categories.filter((category) =>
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
    this.categoryService.getCategories().subscribe((result) => {
      console.log(result);
      this.categories = result;
      this.cdr.markForCheck();
    });
  }
  delete(id: string){
    this.categoryService.deleteCategoryById(id).subscribe((_result:any) => {
      alert("Category deleted successfully");
      this.getServerData();
    });
  }
}

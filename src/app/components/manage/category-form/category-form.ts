import {  ChangeDetectorRef, Component, inject  } from '@angular/core';
import { CategoryService } from '../../../services/category';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [ FormsModule, MatButtonModule, MatInputModule],
  selector: 'app-category-form',
  styleUrl: './category-form.scss',
  templateUrl: './category-form.html',
})
export class CategoryForm {
 private readonly cdr = inject(ChangeDetectorRef);
 name! : string;
 categoryService = inject(CategoryService);
 router = inject(Router);
 route = inject(ActivatedRoute);
 isEdit = false;
 id! : string;

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if(this.id){
      this.isEdit = true;
      this.categoryService.getCategoryById(this.id).subscribe((result) => {
        this.name = result.name;
        this.cdr.markForCheck();
      });
    }
  }

  add() {
    console.log(this.name);
    this.categoryService.addCategory(this.name).subscribe(() => {
      alert("Category added successfully");
      this.router.navigate(['/admin/categories']);
    });
  }

  update() {
    console.log(this.name);
    this.categoryService.updateCategory(this.id, this.name).subscribe(() => {
      alert("Category updated successfully");
      this.router.navigate(['/admin/categories']);
    });
  }
}
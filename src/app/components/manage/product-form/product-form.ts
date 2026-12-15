import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../services/category';
import { BrandService } from '../../../services/brand';
import { Category } from '../../../type/category';
import { Brand } from '../../../type/brand';
import { ProductService } from '../../../services/product';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, MatFormFieldModule, MatSelectModule, MatCheckboxModule],
  selector: 'app-product-form',
  styleUrl: './product-form.scss',
  templateUrl: './product-form.html',
})
export class ProductForm {
  formBuilder = inject(FormBuilder);
  productForm = this.formBuilder.group({
    name: [null, [Validators.required, Validators.minLength(5)]],
    shortDescription: [null, [Validators.required, Validators.minLength(10)]],
    description: [null, [Validators.required, Validators.minLength(50)]],
    price: [null, [Validators.required]],
    discount: [],
    images: this.formBuilder.array([]),
    categoryId: [null, [Validators.required]],
    brandId: [null, [Validators.required]],
    isFeatured:[false],
    isNewProduct:[false]
  });
  id!: string;
  route = inject(ActivatedRoute);

  router = inject(Router)
  categoryService = inject(CategoryService);
  brandService = inject(BrandService);
  productService = inject(ProductService);


  categories: Category[] = [];
  brands: Brand[] = [];

  ngOnInit() {
    this.categoryService.getCategories().subscribe((result) => {
      this.categories = result
    })
    this.brandService.getBrands().subscribe((result) => {
      this.brands = result
    })
    this.id = this.route.snapshot.params["id"];
    console.log(this.id)
    if (this.id) {
      this.productService.getProductById(this.id).subscribe((result) => {
        for (let index = 0; index < result.images.length; index++) {
          this.addImage();
        }
        this.productForm.patchValue(result as any); //นำค่าจาก result ไปเติมในช่องฟอร์มที่ชื่อ control ตรงกัน โดยไม่จำเป็นต้องมีครบทุกช่อง
      })
    } else {
      this.addImage();
    }
  }
  addProduct() {
    let value = this.productForm.value
    console.log(value);

    this.productService.addProduct(value as any).subscribe((_result) => {
      alert('Product Added')
      this.router.navigateByUrl("/admin/products")
    });

  }
  updateProduct() {
    let value = this.productForm.value
    console.log(value);

    this.productService.updateProduct(this.id,value as any).subscribe((_result) => {
      alert('Product Updated')
      this.router.navigateByUrl("/admin/products")
    });
  }

  addImage() {
    this.images.push(this.formBuilder.control(null));
  }

  get images() {
    return this.productForm.get('images') as FormArray;
  }

  removeImage() {
    this.images.removeAt(this.images.controls.length - 1);
  }
}

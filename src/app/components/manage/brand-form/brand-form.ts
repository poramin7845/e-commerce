import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { BrandService } from '../../../services/brand';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [FormsModule, MatButtonModule, MatInputModule],
  selector: 'app-brand-form',
  styleUrl: './brand-form.scss',
  templateUrl: './brand-form.html',
})
export class BrandForm {
  private readonly cdr = inject(ChangeDetectorRef);
  name!: string;
  brandService = inject(BrandService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  isEdit = false;
  id!: string;

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.brandService.getBrandById(this.id).subscribe((result) => {
        this.name = result.name;
        this.cdr.markForCheck();
      });
    }
  }

  add() {
    console.log(this.name);
    this.brandService.addBrand(this.name).subscribe(() => {
      alert("Brand added successfully");
      this.router.navigate(['/admin/brands']);
    });
  }

  update() {
    console.log(this.name);
    this.brandService.updateBrand(this.id, this.name).subscribe(() => {
      alert("Brand updated successfully");
      this.router.navigate(['/admin/brands']);
    });
  }
}

import { ChangeDetectorRef, Component, inject } from '@angular/core';
// import { CategoryService } from '../../services/category';
import { Category } from '../../type/category';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { CustomerService } from '../../services/customer';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class HeaderComponent {
  customerService = inject(CustomerService);
  categoryList: Category[] = [];
  private readonly cdr = inject(ChangeDetectorRef);
  authService=inject(Auth);
  ngOnInit() {
    this.customerService.getCategories().subscribe((result) => {
      this.categoryList = result;
      this.cdr.markForCheck();
    })
  }
  router = inject(Router)
  onSearch(e: any) {
    if (e.target.value) {
      this.router.navigateByUrl("products?search=" + e.target.value)
    }  
  }
  serchCategory(id: string) {
    this.router.navigateByUrl("products?categoryId=" + id!)
  }

  logout(){
    this.authService.logout();
    this.router.navigateByUrl("/login");
    this.authService.setUserName(null)
  }
}

import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { CategoriesComponent } from './components/manage/categories/categories';
import { CategoryForm } from './components/manage/category-form/category-form';
import { BrandForm } from './components/manage/brand-form/brand-form';
import { BrandsComponent } from './components/manage/brands/brands';
import { ProductForm } from './components/manage/product-form/product-form';
import { ProductComponent } from './components/manage/products/products';
import { ProductList } from './components/product-list/product-list';
import { ProductDetail } from './components/product-detail/product-detail';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { adminGuard } from './core/admin-gauard';
import { AdminDashboard } from './components/manage/admin-dashboard/admin-dashboard';
import { authGuard } from './core/auth-guard';
import { CustomerProfile } from './components/customer-profile/customer-profile';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        canActivate: [authGuard]
    },
    {
        path: "admin",
        component: AdminDashboard,
        canActivate: [adminGuard]
    },
    {
        path: "admin/categories",
        component: CategoriesComponent,
        canActivate: [adminGuard]
    },
    {
        path: "admin/categories/add",
        component: CategoryForm,
        canActivate: [adminGuard]
    },
    {
        path: "admin/categories/:id",
        component: CategoryForm,
        canActivate: [adminGuard]
    },
    {
        path: "admin/brands",
        component: BrandsComponent,
        canActivate: [adminGuard]
    },
    {
        path: "admin/brands/add",
        component: BrandForm,
        canActivate: [adminGuard]
    },
    {
        path: "admin/brands/:id",
        component: BrandForm,
        canActivate: [adminGuard]
    },
    {
        path: "admin/products",
        component: ProductComponent,
        canActivate: [adminGuard]
    },
    {
        path: "admin/products/add",
        component: ProductForm,
        canActivate: [adminGuard]
    },
    {
        path: "admin/products/:id",
        component: ProductForm,
        canActivate: [adminGuard]
    },
    {
        path: "products",
        component: ProductList,
        canActivate: [authGuard]
    },
    {
        path: "product/:id",
        component: ProductDetail,
        canActivate: [authGuard]
    },
    {
        path: "profile",
        component: CustomerProfile,
        canActivate: [authGuard]
    },
    {
        path: "register",
        component: Register,
    },
    {
        path: "login",
        component: Login,
    }


];

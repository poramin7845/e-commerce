import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../type/product';
import { environment } from '../../environments/environment';
import { Category } from '../type/category';

@Injectable({
    providedIn: 'root'
})
export class CustomerService {
    http = inject(HttpClient);
    constructor() { }

    getNewProducts() {
        return this.http.get<Product[]>(environment.apiUrl + "/customer/new-products");
    }
    getFeaturedProducts() {
        return this.http.get<Product[]>(environment.apiUrl + "/customer/featured-products");
    }

    getCategories() {
        return this.http.get<Category[]>(environment.apiUrl + "/customer/categories");
    }

}

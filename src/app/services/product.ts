import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../type/product';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private readonly http = inject(HttpClient);
    constructor() { }

    getProducts() {
        return this.http.get<Product[]>(environment.apiUrl + '/product');
    }

    getProductById(id: string) {
        return this.http.get<Product>(environment.apiUrl + '/product/' + id);
    }

    addProduct(model: Product) {
        return this.http.post(environment.apiUrl + '/product', model);
    }

    updateProduct(id: string, model: Product) {
        return this.http.put(environment.apiUrl + '/product/' + id,model);
    }

    deleteProductById(id: string) {
        return this.http.delete(environment.apiUrl + '/product/' + id, { responseType: 'text' });
    }

    // kew change uodate11111111111
}



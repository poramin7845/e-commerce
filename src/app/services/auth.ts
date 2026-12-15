import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';


@Injectable({
    providedIn: 'root'
})
export class Auth {

    constructor() { }
    http = inject(HttpClient);

    register(name: string, email: string, password: string) {
        return this.http.post(environment.apiUrl + "/auth/register", {
            name, email, password
        });
    }
    login(email: string, password: string) {
        return this.http.post(environment.apiUrl + "/auth/login", {
            email, password
        });
    }

    get isLoggedIn() {
        let token = localStorage.getItem("token");
        if (token) {
            return true;
        }
        return false;
    }
    get isAdmin() {
        let userData = localStorage.getItem('user');
        if (userData) {
            return JSON.parse(userData).isAdmin;
        }
        return false;
    }
    // private readUserName(): string | null {
    //     const user = localStorage.getItem('user');
    //     return user ? JSON.parse(user).name ?? null : null;
    // }
    // private readonly _userName = signal<string | null>(this.readUserName());
    // readonly userName = this._userName.asReadonly();

    // setUserName(name: string | null) {
    //     this._userName.set(name);
    // }

    // get userName(){
    //     let userData = localStorage.getItem('user');
    //     if (userData){
    //         return JSON.parse(userData).name;
    //     }
    //     return null;
    // }

    private readonly _userName = signal<string | null>(
        JSON.parse(localStorage.getItem('user') ?? 'null')?.name ?? null
    );

    get userName() {
        return this._userName();
    }
    
    setUserName(name: string | null) {
        this._userName.set(name);
    }

    get userEmail() {
        let userData = localStorage.getItem('user');
        if (userData) {
            return JSON.parse(userData).email;
        }
        return null;
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

}

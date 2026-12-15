import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';

@Component({
  imports: [],
  selector: 'app-customer-profile',
  styleUrl: './customer-profile.scss',
  templateUrl: './customer-profile.html',
})
export class CustomerProfile {
  authService=inject(Auth);
}

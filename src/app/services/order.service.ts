import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  API_URL = `${this.services.APIUrl}/order`;

  constructor(private services:ServiceService) { }
}

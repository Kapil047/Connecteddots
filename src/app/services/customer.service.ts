import { Injectable } from '@angular/core';
import {
  IBatchRequest,
  ICustomerDataRequest,
  ICustomerRequest,
  IUpdateCustomerBatchRequest,
  IUpdateCustomerCourseRequest
} from '../models/customer.model';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { IUpdatePassword } from '../models/auth.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  API_URL = `${this.services.APIUrl}/customer`;

  constructor(
    private http: HttpClient,
    private services: ServiceService,
    private authService: AuthService
  ) {}
  save(values: ICustomerRequest) {
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  updatePassword(request: IUpdatePassword) {
    return this.http.post(
      `${this.API_URL}/password`,
      JSON.stringify(request),
      this.services.headers
    );
  }

  getCustomers() {
    return this.http.get(`${this.API_URL}`);
  }
  getCustomerDetails(guid?: string) {
    if(!guid)
      guid = this.authService.getLoggedinUserDetails().Id
    return this.http.put(this.API_URL + '/' + guid, this.services.headers);
  }

  // savecustomer
  saveCustomer(values: ICustomerDataRequest) {
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  saveCustomerprofile(values: any) {
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  deleteCustomer(id: string) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
  
}

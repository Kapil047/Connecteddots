import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { IUserRequest } from '../models/user.model';
import { IUpdatePassword, IUpdateUserRolesRequest } from '../models/auth.model';
import { parseJwt } from "../helpers/utils";
// import { IUpdateUserPasswordRequest,  IValidateLoginRequest } from "../models/user.model";

// import moment from "../../app/;

@Injectable({
  providedIn: 'root'
})
export class UserService {
  APIUrl = `${this.services.APIUrl}/User`;
  
  constructor(private http: HttpClient, private services: ServiceService) {}
  getAll() {
    return this.http.get(`${this.APIUrl}`);
  }
  getDetails(id: number) {
    return this.http.put(
      `${this.APIUrl}/${id}`,
      this.services.headers
    );
  }
  //this will fetch the details from the logged in token itself
  getUserDetails() {
    return this.http.get(
      `${this.APIUrl}/details/`,
      this.services.headers
    );
  }
  delete(id: string) {
    return this.http.delete(`${this.APIUrl}/${id}`,
    this.services.headers);
  }
  save(values: IUserRequest) {
    return this.http.post(
      `${this.APIUrl}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  
  getUsers(){
   
    return this.http.get(`${this.APIUrl}`);

  }
  getSuppliers(){
    return this.http.get(`${this.APIUrl}?f='supplier`);

  }
  updatePassword(request:IUpdatePassword) {
    return this.http.post(
      `${this.APIUrl}/password`,
      JSON.stringify(request),
      this.services.headers
    );
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';
import { ILoginRequest, IUpdateUserRolesRequest, IValidTokenRequest } from '../models/auth.model';
import { parseJwt } from '../utils';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient, private services: ServiceService) {}
  login(request: ILoginRequest) {
    return this.http.post(
      `${this.services.APIUrl}/auth/login`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  ifAdmin() {
    return JSON.parse(this.getLoggedinUserDetails()?.Roles).some((x:any)=>x.Name=='SuperAdmin')
  }
  getLoggedinUserDetails() {
    let token: any = localStorage.getItem('userToken');
    if (token) return parseJwt(token);

    token = localStorage.getItem('token');
    return parseJwt(token);
  }
  ifTokenValid(request: IValidTokenRequest) {
    return this.http.post(
      `${this.services.APIUrl}/auth/refreshToken`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  
  updateRoles(request:IUpdateUserRolesRequest) {
    return this.http.post(
      `${this.services.APIUrl}/auth/role`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  getUserRoles(){
    return this.http.get(`${this.services.APIUrl}/auth/role`);

  }
  
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { AuthService } from './auth.service';
@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  API_URL = `${this.services.APIUrl}/property`;
  constructor( private http: HttpClient,
    private services: ServiceService,
    private authService: AuthService) { }

    saveProperty(values: any) {
      return this.http.post(
        `${this.API_URL}`,
        JSON.stringify(values),
        this.services.headers
      );
    }
    getProperties() {
      return this.http.get(`${this.API_URL}`);
    }
    getPropertyDetails(guid?: string) {
      // debugger
      return this.http.put(this.API_URL + '/' + guid, this.services.headers);
    }
    
  deleteProperty(id: string) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }


}

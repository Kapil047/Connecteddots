import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { AuthService } from './auth.service';
import { IUpdateFormQuestionRequest } from '../models/forms.model';

@Injectable({
  providedIn: 'root'
})
export class FormsService { API_URL = `${this.services.APIUrl}/form`;
constructor( private http: HttpClient,
  private services: ServiceService,
  private authService: AuthService) { }

  saveForm(values: any) {
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  getForms() {
    return this.http.get(`${this.API_URL}`);
  }
  getFormDetails(guid?: string) {
    // debugger
    return this.http.put(this.API_URL + '/' + guid, this.services.headers);
  }
  
deleteForm(id: number) {
  return this.http.delete(`${this.API_URL}/${id}`);
}
deleteFormResponse(id: number) {
  return this.http.delete(`${this.API_URL}/response/${id}`);
}

mapFormQuestion(request:IUpdateFormQuestionRequest) {
  return this.http.post(
    `${this.API_URL}/MapQuestion`,
    JSON.stringify(request),
    this.services.headers
  );
}
}

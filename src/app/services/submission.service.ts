import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';

@Injectable({
  providedIn: 'root'
})
export class SubmissionService {
  API_URL = `${this.services.APIUrl}/assignment/submissions`;
  constructor(private http:HttpClient, private services:ServiceService) { }

  getSubmissions(){
    return this.http.get(`${this.API_URL}`);
  }
}

import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TracibilityService {
  APIUrl = `${this.services.APIUrl}`;
  constructor(private services:ServiceService, private http:HttpClient) { 
    
  }
  getProcess() {
    return this.http.get(`${this.APIUrl}/process`);
  }
}

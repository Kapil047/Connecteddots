import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private configUrl = 'assets/apiConfig.json';

  constructor(private http: HttpClient, private router: Router) { }

  
  getConfiguration(): Promise<any> {
    return this.http.get<any>(this.configUrl).toPromise();
  }

}

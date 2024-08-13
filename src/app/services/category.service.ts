import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { ICategoryRequest } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  API_URL = `${this.services.APIUrl}`;
  constructor(private http:HttpClient, private services:ServiceService) { }

  getCategories(){
    return this.http.get(`${this.API_URL}/category`);

  }
  saveCategories(values: ICategoryRequest) {
    // ;
    return this.http.post(
      `${this.API_URL}/category`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  deleteCategory(id:number) {
    return this.http.delete(`${this.API_URL}/category/${id}`);
  }
  getCategoryDetails(id: string) {
    return this.http.put(this.API_URL + "/category/" + id,this.services.headers);
  }
 
}

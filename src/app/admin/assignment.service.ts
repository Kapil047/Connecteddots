import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from '../services/service.service';
import { IAssignmentRequest, IUpdateAssignmentCategoryRequest } from '../models/assignment.model';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  API_URL = `${this.services.APIUrl}/assignment`;
  api = `${this.services.APIUrl}/assignment/Submit`;
  constructor(private http:HttpClient, private services:ServiceService) { }

  saveAssignment(values: IAssignmentRequest) {
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  savecustomerAssignment(values: any) {
    return this.http.post(
      `${this.api}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  mapcategory(request:IUpdateAssignmentCategoryRequest) {
    return this.http.post(
      `${this.API_URL}/Mapcategory`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  getAssignmentDetails(id: string) {
    return this.http.put(this.API_URL + "/" + id,this.services.headers);
  }
  getAssignments(){
    return this.http.get(`${this.API_URL}`);

  }
  deleteAssignment(id:string) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}

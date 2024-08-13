import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';
import { ILibraryRequest, IUpdateLibraryCategoryRequest } from '../models/libraray.model';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {
  API_URL = `${this.services.APIUrl}/library`;

  constructor(private http:HttpClient, private services:ServiceService) { }
  getLibraryDetails(id: string) {
    return this.http.put(this.API_URL + "/" + id,this.services.headers);
  }
  getLibraries(){
    return this.http.get(`${this.API_URL}`);

  }
  deleteLibrary(id:number) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
  saveLibrary(values: ILibraryRequest) {
    
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  mapcategory(request:IUpdateLibraryCategoryRequest) {
    return this.http.post(
      `${this.API_URL}/Mapcategory`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  mapLibraryCourse(courseId?: number, libraryId?: string) {
    return this.http.post(
      `${this.API_URL}/MapCourse`,
      JSON.stringify({
        courseId: courseId,
        libraryId: libraryId,
      }),
      this.services.headers
    );
  }
}

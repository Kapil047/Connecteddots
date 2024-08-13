import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { AuthService } from './auth.service';
import { IOptionRequest } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionsService {
  API_URL = `${this.services.APIUrl}/form/question`;
  api_url=`${this.services.APIUrl}/form/option`;
  constructor( private http: HttpClient,
    private services: ServiceService,
    private authService: AuthService) { }

    saveQuestion(values: any) {
      return this.http.post(
        `${this.API_URL}`,
        JSON.stringify(values),
        this.services.headers
      );
    }
    getQuestions() {
      return this.http.get(`${this.API_URL}`);
    }
    getQuestionDetails(guid?: string) {
      // debugger
      return this.http.put(this.API_URL + '/' + guid, this.services.headers);
    }
    
  deleteQuestion(id: number) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
  deleteOption(id: number) {
    return this.http.delete(`${this.api_url}/${id}`);
  }
  saveOptions(values: IOptionRequest) {
    
    return this.http.post(
      `${this.api_url}`,
      JSON.stringify(values),
      this.services.headers
    );
  }

}

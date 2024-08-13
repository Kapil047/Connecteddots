import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { IAdminQuizRequest, IAnswerRequest, IQuestionRequest, IUpdateQuestionCategoryRequest, IUpdateQuestionQuizRequest, IUpdateQuizCategoryRequest } from '../models/question.model';


@Injectable({
  providedIn: 'root'
})
export class QuestionnaireService {
  API_URL = `${this.services.APIUrl}/Quiz/Question`;
  api_url = `${this.services.APIUrl}/Quiz/Question/Answer`
  quiz_url =  `${this.services.APIUrl}/Quiz`
  constructor(private http:HttpClient, private services:ServiceService) { }

  getQuestionnaireDetails(id: string) {
    return this.http.put(this.API_URL + "/" + id,this.services.headers);
  }
  getQuizDetails(id: string) {
    return this.http.put(this.quiz_url + "/" + id,this.services.headers);
  }
  getQuestions(){
    return this.http.get(`${this.API_URL}`);

  }
  getQuiz(){
    return this.http.get(`${this.quiz_url}`);

  }
  getAnswers(){
    return this.http.get(`${this.api_url}`);

  }
  saveQuestion(values: IQuestionRequest) {
    
    return this.http.post(
      `${this.API_URL}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  saveQuiz(values: IAdminQuizRequest) {
    
    return this.http.post(
      `${this.quiz_url}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  mapcategory(request:IUpdateQuestionCategoryRequest) {
    return this.http.post(
      `${this.API_URL}/Mapcategory`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  mapQuestionQuiz(request:IUpdateQuestionQuizRequest) {
    return this.http.post(
      `${this.quiz_url}/MapQuestion`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  mapQuizCategory(request:IUpdateQuizCategoryRequest) {
    return this.http.post(
      `${this.quiz_url}/Mapcategory`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  deleteQuestion(id:number) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
  deleteQuiz(id:number) {
    return this.http.delete(`${this.quiz_url}/${id}`);
  }
  saveAnswer(values: IAnswerRequest) {
    
    return this.http.post(
      `${this.api_url}`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  deleteAnswer(id:number) {
    return this.http.delete(`${this.API_URL}/DeleteAnswer/${id}`);
  }

}

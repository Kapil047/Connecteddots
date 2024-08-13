import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from '../services/service.service';
import { ITopicRequest } from '../models/topic.model';

@Injectable({
  providedIn: 'root'
})
export class TopicService {
  APIUrl = `${this.services.APIUrl}/topic`;

  constructor(private http:HttpClient, private services:ServiceService) { }
  getTopics() {
    return this.http.get(`${this.APIUrl}`);
  }
  getFooters() {
    return this.http.get(`${this.APIUrl}/topics?f=footer`);
  }
  // getTopicDetails(id?: number, slug?: string) {
  //   if (id)
  //     return this.http.post(
  //       `${this.APIUrl}`,
  //       JSON.stringify(id),
  //       this.services.headers
  //     );
  //   else return this.http.get(`${this.APIUrl}/topicDetails/${slug}`);
  // }
  getTopicDetails(id: string) {
    return this.http.put(this.APIUrl + "/" + id,this.services.headers);
  }
  saveTopic(request: ITopicRequest) {
    return this.http.post(
      `${this.APIUrl}`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  deleteTopic(id: number) {
    return this.http.post(
      `${this.APIUrl}/deletetopic/`,
      JSON.stringify(id),
      this.services.headers
    );
  }
}

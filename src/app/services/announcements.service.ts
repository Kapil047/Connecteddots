import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { IAnnouncementRequest, IUpdateAnnouncementCourseRequest } from '../models/announcement.model';

@Injectable({
  providedIn: 'root'
})
export class AnnouncementsService {
  API_URL = `${this.services.APIUrl}`;
  constructor(private http:HttpClient, private services:ServiceService) { }


  getAnnouncements(){
    return this.http.get(`${this.API_URL}/announcement`);

  }
  saveAnnouncements(values: IAnnouncementRequest) {
    // ;
    return this.http.post(
      `${this.API_URL}/announcement`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  mapAnnouncementCourse(request: IUpdateAnnouncementCourseRequest) {
    return this.http.post(
      `${this.API_URL}/announcement/MapCourse`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  deleteAnnouncement(id:number) {
    return this.http.delete(`${this.API_URL}/Announcement/${id}`);
  }
  getAnnouncementDetails(guid: string) {
    return this.http.put(this.API_URL + '/announcement/' + guid, this.services.headers);
  }
  
  // getAnnouncementDetails(id: number) {
  //   return this.http.put(this.API_URL + "/annoncement/" + id,this.services.headers);
  // }
}

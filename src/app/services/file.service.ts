import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';
import { IAddDownloadRequest } from '../models/file.model';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  APIUrl = `${this.services.APIUrl}/file`;

  constructor(private http: HttpClient, private services: ServiceService) {}
  UploadFile(formdata: any) {
    return this.http.post(this.APIUrl + '/Upload', formdata, {
      reportProgress: true,
      observe: 'events',
    });
  }
  AddDownload(request: IAddDownloadRequest) {
    return this.http.post(
      this.APIUrl + '/adddownload',
      JSON.stringify(request),
      this.services.headers
    );
  }
  delete(guid:string) {
    return this.http.delete(`${this.APIUrl}/${guid}`);
  }
}

import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { ServiceService } from './service.service';
import { IUpdatePassword } from '../models/auth.model';
import { AuthService } from './auth.service';
import { Observable, map, of, switchMap } from 'rxjs';
import { ILeadDataRequest } from '../models/lead.model';
import { IAddFollowUp, ISaveLeadStatusRequest } from '../models/settings.model';

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  API_URL = `${this.services.APIUrl}/lead`;
  constructor( private http: HttpClient,
    private services: ServiceService,
    private authService: AuthService) { }

    saveLead(values: ILeadDataRequest) {
      return this.http.post(
        `${this.API_URL}`,
        JSON.stringify(values),
        this.services.headers
      );
    }
    getLeads() {
      return this.http.get(`${this.API_URL}`);
    }
    getLeadDetails(guid?: string) {
      return this.http.get(this.API_URL + '/' + guid, this.services.headers);
    }
    getLeadSource(guid?: string) {
      // debugger
      return this.http.get(`${this.API_URL}/source`);
    }
    deleteLead(id: string) {
      return this.http.delete(`${this.API_URL}/${id}`);
    }
    //#region Lead Status
    saveLeadStatus(values: ISaveLeadStatusRequest) {
      return this.http.post(
        `${this.services.APIUrl}/Lead/status`,
        JSON.stringify(values),
        this.services.headers
      );
    }
  
    deleteLeadStatus(id: number) {
      return this.http.delete(
        `${this.services.APIUrl}/Lead/status/${id}`,
        this.services.headers
      );
    }
  
    getLeadStatusDetails(id: number) {
      return this.http.get(`${this.API_URL}/status/${id}`, this.services.headers);
    }
    getLeadStatus() {
      return this.http.get(`${this.API_URL}/status`);
    }
    //#endregion
    assign(leadId:string)
    {
      return this.http.put(this.API_URL + '/assign/' + leadId, this.services.headers);

    }
    addFollowUp(values: IAddFollowUp) {
      return this.http.post(
        `${this.services.APIUrl}/Lead/followup`,
        JSON.stringify(values),
        this.services.headers
      );
    }
    deleteFollowUp(id: number) {
      return this.http.delete(`${this.API_URL}/followup/${id}`);
    }
}

// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { ServiceService } from './service.service';
// import {
//   IAddPageinRole,
//   ICityRequest,
//   IEmailTemplateRequest,
//   ISaveCountryRequest,
//   ISaveLeadStatusRequest,
//   ISaveAssignRolesRequest,
//   IStateRequest,
// } from '../models/settings.model';
// import { IAddAssignRole, IAddUserRole } from '../models/assign-role.model';

// @Injectable({
//   providedIn: 'root',
// })
// export class SettingsService {
//   APIUrl = `${this.services.APIUrl}/Settings`;
//   assignRoleApiUrl = `${this.services.APIUrl}/Auth`;
//   constructor(private http: HttpClient, private services: ServiceService) {}

//   getCountries() {
//     return this.http.get(`${this.APIUrl}/country`);
//   }

//   getStates(countryId: number) {
//     return this.http.get(`${this.APIUrl}/State/${countryId}`);
//   }
//   getStateDetails(Id: number) {
//     return this.http.get(`${this.APIUrl}/State/${Id}`);
//   }
//   getCityDetails(Id: number) {
//     return this.http.get(`${this.APIUrl}/State/${Id}`);
//   }
  
//   deleteState(id: number) {
//     return this.http.delete(
//       `${this.APIUrl}/deletestate/${id}`,
//       this.services.headers
//     );
//   }
//   saveState(request: IStateRequest) {
//     return this.http.post(
//       `${this.APIUrl}/State`,
//       JSON.stringify(request),
//       this.services.headers
//     );
//   }
//   saveCity(request: ICityRequest) {
//     return this.http.post(
//       `${this.APIUrl}/City`,
//       JSON.stringify(request),
//       this.services.headers
//     );
//   }
//   getCountryDetails(id: number) {
//     return this.http.get(`${this.APIUrl}/country/${id}`, this.services.headers);
//   }

  

//   deleteCountry(id: number) {
//     return this.http.delete(
//       `${this.APIUrl}/deletecountry/${id}`,
//       this.services.headers
//     );
//   }
//   deleteCity(id: number) {
//     return this.http.delete(
//       `${this.APIUrl}/City/${id}`,
//       this.services.headers
//     );
//   }
//   saveCountry(values: ISaveCountryRequest) {
//     return this.http.post(
//       `${this.APIUrl}/country`,
//       JSON.stringify(values),
//       this.services.headers
//     );
//   }


//   getSitePages() {
//     return this.http.get(`${this.APIUrl}/getsitepages`);
//   }
//   addPageinRole(values: IAddPageinRole) {
//     return this.http.post(
//       `${this.APIUrl}/addpageinrole`,
//       JSON.stringify(values),
//       this.services.headers
//     );
//   }

//   addUserRole(values: IAddUserRole) {
//     return this.http.post(
//       `${this.assignRoleApiUrl}/UserRole`,
//       JSON.stringify(values),
//       this.services.headers
//     );
//   }

//   addAssignRole(values: IAddAssignRole) {
//     return this.http.post(
//       `${this.assignRoleApiUrl}/AssignRole`,
//       JSON.stringify(values),
//       this.services.headers
//     );

//   }
//   editAssignRole(id: any) {
//     return this.http.post(
//       `${this.assignRoleApiUrl}/RoleDetails`,
//       JSON.stringify(id),
//       this.services.headers
//     );
//   }

  



//   getEmailTemplates() {
//     return this.http.get(`${this.APIUrl}/EmailTemplate`);
//   }
//   getEmailTemplateDetails(id: number) {
//     return this.http.get(`${this.APIUrl}/EmailTemplate/${id}`);
//   }
//   saveEmailTemplate(request: IEmailTemplateRequest) {
//     return this.http.post(
//       `${this.APIUrl}/EmailTemplate`,
//       JSON.stringify(request),
//       this.services.headers
//     );
//   }
//   deleteEmailTemplate(id: number) {
//     return this.http.post(
//       `${this.APIUrl}/deleteEmailTemplate/`,
//       JSON.stringify(id),
//       this.services.headers
//     );
//   }
// }


import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';
import {
  IAddPageinRole,
  ICityRequest,
  IEmailTemplateRequest,
  ISaveCountryRequest,
  ISaveLeadStatusRequest,
  ISaveAssignRolesRequest,
  IStateRequest,
} from '../models/settings.model';
import { IAddAssignRole, IAddUserRole } from '../models/assign-role.model';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  APIUrl = `${this.services.APIUrl}/Settings`;
  assignRoleApiUrl = `${this.services.APIUrl}/Auth`;

  constructor(private http: HttpClient, private services: ServiceService) {}

  getCountries() {
    return this.http.get(`${this.APIUrl}/country`);
  }

  getStates(countryId: number) {
    return this.http.get(`${this.APIUrl}/State/${countryId}`);
  }

  getStateDetails(Id: number) {
    return this.http.get(`${this.APIUrl}/State/${Id}`);
  }

  getCityDetails(Id: number) {
    return this.http.get(`${this.APIUrl}/State/${Id}`);
  }
  
  deleteState(id: number) {
    return this.http.delete(
      `${this.APIUrl}/deletestate/${id}`,
      this.services.headers
    );
  }

  saveState(request: IStateRequest) {
    return this.http.post(
      `${this.APIUrl}/State`,
      JSON.stringify(request),
      this.services.headers
    );
  }

  saveCity(request: ICityRequest) {
    return this.http.post(
      `${this.APIUrl}/City`,
      JSON.stringify(request),
      this.services.headers
    );
  }

  getCountryDetails(id: number) {
    return this.http.get(`${this.APIUrl}/country/${id}`, this.services.headers);
  }

  deleteCountry(id: number) {
    return this.http.delete(
      `${this.APIUrl}/deletecountry/${id}`,
      this.services.headers
    );
  }

  deleteCity(id: number) {
    return this.http.delete(
      `${this.APIUrl}/City/${id}`,
      this.services.headers
    );
  }

  saveCountry(values: ISaveCountryRequest) {
    return this.http.post(
      `${this.APIUrl}/country`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  getSitePages() {
    return this.http.get(`${this.APIUrl}/getsitepages`);
  }

  addPageinRole(values: IAddPageinRole) {
    return this.http.post(
      `${this.APIUrl}/addpageinrole`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  addUserRole(values: IAddUserRole) {
    return this.http.post(
      `${this.assignRoleApiUrl}/UserRole`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  addAssignRole(values: IAddAssignRole) {
    return this.http.post(
      `${this.assignRoleApiUrl}/AssignRole`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  editAssignRole(id: any) {
    return this.http.post(
      `${this.assignRoleApiUrl}/RoleDetails`,
      JSON.stringify(id),
      this.services.headers
    );
  }

  getEmailTemplates() {
    return this.http.get(`${this.APIUrl}/EmailTemplate`);
  }

  getEmailTemplateDetails(id: number) {
    return this.http.get(`${this.APIUrl}/EmailTemplate/${id}`);
  }

  saveEmailTemplate(request: IEmailTemplateRequest) {
    return this.http.post(
      `${this.APIUrl}/EmailTemplate`,
      JSON.stringify(request),
      this.services.headers
    );
  }

  deleteEmailTemplate(id: number) {
    return this.http.post(
      `${this.APIUrl}/deleteEmailTemplate/`,
      JSON.stringify(id),
      this.services.headers
    );
  }
}

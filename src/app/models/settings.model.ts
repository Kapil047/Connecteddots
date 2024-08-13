export interface IAddPageinRole {
  roleId: number;
  pagesId: number[];
}
export interface ISaveCountryRequest {
  id?: number;
  name?: string;
  twoLetterIsoCode?: string;
  threeLetterIsoCode?: string;
  allowsBilling?: boolean;
  allowsShipping?: boolean;
  numericIsoCode?: number;
  published?: boolean;
  displayOrder?: number;
}
export interface ISaveLeadStatusRequest {
  id?: number;
  name?: string;
  description?: string;
  active: boolean;
  parentId?: any;
  previousStatusId?: any;
  inputRequried: boolean;
  inputControlType?: string;
  inputNotes?: string;
}
export interface ISaveAssignRolesRequest {
  id?: number;
  name?: string;
  description?: string;
  active: boolean;
  parentId?: any;
  previousStatusId?: any;
  inputRequried: boolean;
  inputControlType?: string;
  inputNotes?: string;
}

export interface ISaveStateRequest {
  id?: number;
  name: string;
  abbreviation: string;
  countryId: number;
  published: boolean;
  displayOrder: number;
}
export interface IEmailTemplateRequest {
  id?: number;
  name: string;
  subject: string;
  sendTo: string;
  systemName?: string;
  templateHTML: string;
  active: boolean;
  previewFirst: boolean;
}
export interface IStateRequest {
  id?: number;
  name: string;
  abbreviation: string;
  countryId: number;
  published: boolean;
  displayOrder: number;
}
export interface ICityRequest {
  id?: number;
  name: string;
  countryId: number;
  stateId: number;
  published: boolean;
  displayOrder: number;
}
export interface IAddFollowUp {
  leadId: string;
  notes?: string;
  followUpDate: Date;
}

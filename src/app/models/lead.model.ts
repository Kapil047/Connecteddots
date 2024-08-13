export interface ILeadDataRequest {
  guid?: string;
  leadName?: string;
  email?: string;
  phoneNumber?: any;
  propertyId?: any;
  customerId?: any;
  productId?: any;
  source?: string;
  status?: any;
  assignedTo?: string;
  remarks?: string;
  attributes?: {
    configuration?: string;
    area?: string;
    floorNumber?: string;
    facing?: string;
    propertyAge?: string;
  };
}



export interface ILeadStatus {
  active: boolean;
  description: string;
  id: any;
  inputControlType: string;
  inputNotes: string;
  inputRequried: boolean;
  name: string;
  nextStatusId?: number;
  parentStatus?: ILeadStatus;
  subStatus?: ILeadStatus[];
}

export interface ILeadSource {
  id: number;
  systemKeyword: string;
  name: string;
}

export interface ILeadDetails {
  guid: string;
  leadName: string;
  email: string;
  phoneNumber: string;
  followUp:string
  status: {
    status: string;
    subStatus: string;
  };
  source: ILeadSource;
  assignedTo: string;
}

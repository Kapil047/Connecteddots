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

export interface IAddUserRole {
  id?: string;
  name: string;
  systemName: string;
  isSystemRole: boolean;
}

export interface IAddAssignRole {
  parentRoleId: number;
  roleId: number;
  action: string;
}
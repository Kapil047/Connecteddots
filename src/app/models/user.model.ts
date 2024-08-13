export interface IUserRequest {
  guid?: string;
  firstName: string;
  lastName?: string;
  parentUserId?: string;
  password: string;
  userName?: string;
  active?:boolean;
}

export interface IUpdateUserPasswordRequest {
  UserId: number;
  password: string;
}
export interface IUpdateUserRolesRequest{
  action?:string;
  roleId?:number;
  userId?:string;
}




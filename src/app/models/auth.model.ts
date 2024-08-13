export interface ILoginRequest {
  username: string;
  password: string;
  type: string;
}
export enum LoginType {
  admin=0,
  customer=1,
}
export interface IRegisterRequest {
  username: string;
  password: string;
  email: string;
  firstName: string;
  lastName: string;
}
export interface IUpdateUserRolesRequest {
  UserId: number;
  roleId: number;
  action: MethodType;
}
export interface IUpdatePassword {
  id: string;
  password: string;
}
// export enum MethodType {
//   insert=0,
//   delete=1,
//   edit=2,
// }

export enum MethodType{
  insert="insert",
  delete="delete",
  edit="edit",
}
export interface IValidTokenRequest {
  token: string;
  type: number;
}
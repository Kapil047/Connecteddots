export interface IClassRequest {
  title: string;
  description?: string;
  guid?: string;
  dateTime: any;
  url: string;
  adminId: string;
  emailTemplateId?: Number;
  whatsappTemplateId?: Number;
  smstemplateId?: Number;
  duration: any;
}
export interface IUpdateClassCategoryRequest {
  action?: Number;
  classId?: number;
  categoryId?: string;
}
export interface IClassDetails {
  dateTime: Date;
  description: string;
  duration: number;
  guid: string;
  title: string;
  url: string;
  attachments:any
}

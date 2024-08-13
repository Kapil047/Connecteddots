export interface IAnnouncementRequest{
    title?: string;
    description?: string;
    active?:boolean;
    id?:number;
    type?: number;
  
  }
  export interface IUpdateAnnouncementCourseRequest{
    action?:Number;
    announcementId?:number;
    courseId?:string;
  }
  export enum AnnouncementType{
    Link = 0 ,
    Text = 1
  }

import { SafeHtml } from "@angular/platform-browser";

export interface ISidenav {
    id:any;
    title: string;
    path?: string;
    icon?: SafeHtml;
    pageName?:string
    child?: ISidenav[];
    display:boolean;
  }
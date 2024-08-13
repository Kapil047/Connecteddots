export interface ICourseRequest{
    name?: string;
    description?: string;
    guid?:string;
  }
  export interface ICourseDetails {
    guid: string;
    name: string;
    description: string;
    active: boolean;
    customers: {
      firstName: string;
      lastName: string;
      guid: string;
    }[];
    libraries: {
      title: string;
      guid: string;
      active:boolean;
      description: string;
    }[];
    classes: {
      title: string;
      guid: string;
      description: string;
      dateTime: string;
      duration: number;
      admin: string;
      categories:{name:string, guid:string,description:string}
    }[];
  }

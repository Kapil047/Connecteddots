
export interface ILibraryRequest{
    title?: string;
    description?: string;
    guid?:string;
    active:boolean;
    fileId?:Number;
    fileUrl?:string;
    fileName?:string;
    isPublic:boolean;
  
  }
  export interface IUpdateLibraryCategoryRequest{
    action?:Number;
    libraryId?:number;
    categoryId?:string;
  }
  export interface ILibraryDetails {
    guid: string;
    title: string;
    description: string;
    active: boolean;
    file: {
      filename: string;
      downloadUrl: string;
    };
    category: {
      guid: string;
      name: string;
    }[];
  }
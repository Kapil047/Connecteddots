export interface IAssignmentRequest {
    title: string;
    description?: string;
    guid?: string;
   active?:boolean;
   uploads?:[
    {
        fileUrl?:string,
        fileName?:string
    }
   ]
  }
  export interface IUpdateAssignmentCategoryRequest {
    action?: Number;
    assignmentId?: number;
    categoryId?: string;
  }
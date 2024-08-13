export interface IFormDataRequest {
    guid?: string;
    description?: string;
    active?:boolean,
    name?:string,
    displayOrder?: number
    
  }
  export interface IUpdateFormQuestionRequest{
    action?:string;
    questionGuid?:string;
    formGuid?:string;
  }

  export interface IQuestionDataRequest {
    guid?: string;
    text?: string;
    active?:boolean,
    controlType?:string,
    displayOrder: number
  }
import { MethodType } from "./auth.model";

export interface IQuestionRequest{
    text?: string;
    type?: number;
    guid?:string;
    active:boolean;
    answerExplanation?:string 
  }
  export interface IAdminQuizRequest{
    name?: string;
    description?: string;
    guid?:string;
    active:boolean; 
  }
  export enum QuestionType{
    Objective = 0 ,
    Subjective = 1
  }

  export interface IUpdateQuestionCategoryRequest{
    action?:Number;
    questionId?:number;
    categoryId?:string;
  }

  export interface IUpdateQuestionQuizRequest{
    action?:Number;
    questionId?:number;
    quizId?:string;
  }

  export interface IUpdateQuizCategoryRequest{
    action?:MethodType;
    quizId?:number;
    categoryId?:string;
  }

  export interface IAnswerRequest{
    questionId?: string;
    text?: string;
    guid?:string;
    iscorrect:boolean; 
  }
  export interface IOptionRequest{
    questionGuid?: string;
    text?: string;
   
  }
  
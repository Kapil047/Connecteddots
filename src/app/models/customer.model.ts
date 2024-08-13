export interface ICustomerRequest {
  guid?: string;
  email?: string;
  emailToRevalidate?: string;
  adminComment?: string;
  active: boolean;
  firstName?: string;
  lastName?: string;
  phone?: string;
  batch?: string;
  password?:string;
  isTaxExempt?:boolean;
  gender?:string;
  username?:string;
}

export interface IBatchRequest{
  name?: string;
  description?: string;
  guid?:string;

}
export interface IUpdateCustomerCourseRequest{
  action?:Number;
  customerId?:number;
  courseId?:string;
}
export interface IUpdateCustomerBatchRequest{
  action?:Number;
  customerId?:number;
  batchId?:string;
}

export interface ICustomerDataRequest {
  guid?: string;
  email?: string;
  firstName?: string;
  username?:string;
  lastName?: string;
  password?:string;
  active?:boolean;
  gender?:string;
  isTaxExempt?:boolean;
  adminComment?:string;
  emailToRevalidate?:string,
  attributes?:{
            Mobile?: string,
            FatherName?:string,
            MotherName?:string,
            DOB?:string,
            Employment?:string,
            AnnualIncome?:string,
            PermanentAddress?:string,
            CommunicationAddress?:string,
            Aadhaar?:string,
            Pan?:string,
            Photo?:string,
            aadharUrl?:string,
            panUrl?:string,
            photoUrl?:string
  }
}



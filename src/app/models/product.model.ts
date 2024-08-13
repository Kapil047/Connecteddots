import { MethodType } from "./auth.model";

export interface IPartRequest {
    id?: number;
    name: string;
    sku: string;
    manufacturerPartNumber: string;
    shortDescription: string;
    fullDescription: string;
    adminComment: string;
    hasUserAgreement: boolean;
    userAgreementText: string;
    isTaxExempt: boolean;
    taxCategoryId: number;
    stockQuantity: number;
    minStockQuantity: number;
    // lowStockActivityId:number
    notifyAdminForQuantityBelow: number;
    price: number;
    productCost: number;
    weight?: number;
    length?: number;
    width?: number;
    height?: number;
    displayOrder: number;
    published: boolean;
  }
  
  export interface IPartCombinationRequest {
    id?: number;
    name: string;
    sku: string;
    shortDescription: string;
    fullDescription: string;
    adminComment: string;
    hasUserAgreement: boolean;
    userAgreementText: string;
    displayOrder: number;
    published: boolean;
    minParts:number
    maxParts?:number,
  }
  export interface IPartCombinationMappingRequest {
    id?:number
    partId: number;
    combinationId: number;
    action: string;
    minPartQuantity?:number
    maxPartQuantity?:number
  }
  
  export interface IProductCombinationMappingRequest {
    productId: number;
    combinationId: number;
    action: string;
  }
  export interface IProductRequest {
    id?: number;
    name: string;
    shortDescription: string;
    metaDescription: string;
    fullDescription: string;
    adminComment: string;
    displayOrder: number;
    published: boolean;
    slug: string|null;
  }
  export interface IProductCategoryRequest {
    id?: number;
    name: string;
    metaKeywords: string;
    metaTitle: string;
    description: string;
    metaDescription: string;
    parentCategoryId?: number;
    pictureId?: number;
    showOnHomepage: boolean;
    includeInTopMenu: boolean;
    published: boolean;
    displayOrder: number;
    slug?: string | null;
    fullDescription: string;
    
  }
  export interface IProductCategoryDetails {
    id?: number;
    name: string;
    metaKeywords: string;
    metaTitle: string;
    description: string;
    metaDescription: string;
    parentCategoryId?: number;
    pictureId?: number;
    showOnHomepage: boolean;
    includeInTopMenu: boolean;
    published: boolean;
    displayOrder: number;
    slug?: string | null;
    fullDescription: string;
    
    products:any
  }
  export interface IMapProductCategoryRequest {
    categoryGuid: string;
    productGuid: string;
    displayOrder?: number;
    isFeaturedProduct?: boolean;
    action:MethodType
  }
  
  export interface IImageUploadRequest {
    guid: string;
    type: string;
    url: string;
    fileName: string;
    attachmentType:AttachmentType
  }
  export interface IAttachmentRequest {
    id: number;
    type: string;
  }
  export interface IReferenceCodeRequest
  {
    id?:number
    name:string
    enabled:boolean
    systemKeyword?:string
  }
  export interface IPartPricing
  {
    pricingTypeId:number
    vendorId?:number
    price:number
    partId:number
  }
  export enum AttachmentType{
    Image,
    Icon,
    Attachment
  }
  export interface IUpdateProductFormRequest{
    action?:string;
    formId?:number;
    productId?:string;
  }
  
import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { IAttachmentRequest, IImageUploadRequest, IMapProductCategoryRequest, IPartPricing, IProductCategoryRequest, IProductCombinationMappingRequest, IProductRequest,IReferenceCodeRequest, IUpdateProductFormRequest} from './../models/product.model'
// import { ServicesService } from "./services.service";
import { ServiceService } from "./service.service";

@Injectable({
  providedIn: 'root'
})
export class ProductsService{
  APIUrl = `${this.services.APIUrl}/product`;
  API_Url = `${this.services.APIUrl}/product/category`;
  constructor(private http: HttpClient, private services: ServiceService) {}
  
  deleteProduct(id: string) {
    return this.http.delete(
      `${this.APIUrl}/${id}`,
      this.services.headers
    );
  }

  // deleteProducts(id: string) {
  //   return this.http.delete(
  //     `${this.services.APIUrl}/Product/${id}`,
  //     this.services.headers
  //   );
  // }
   

  saveAttachment(values: IImageUploadRequest) {
    return this.http.post(
      `${this.APIUrl}/attachment`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  deleteAttachment(id: number) {
    return this.http.post(
      `${this.APIUrl}/deleteattachment`,
      JSON.stringify(id),
      this.services.headers
    );
  }
  getAttachments(values: IAttachmentRequest) {
    return this.http.post(
      `${this.APIUrl}/attachments`,
      JSON.stringify(values),
      this.services.headers
    );
  }

  getProducts() {
    return this.http.get(`${this.APIUrl}`);
  }
  getProductTypes() {
    return this.http.get(`${this.APIUrl}/types`);
  }
  getTaxCategoryTypes() {
    return this.http.get(`${this.APIUrl}/TaxCategories`);
  }
  getProductDetails(id?: string) {
    return this.http.put(
      `${this.APIUrl}/${id}`,
      this.services.headers
    );
  }
  getProductDetailsBySlug(slug: string) {
    return this.http.get(`${this.APIUrl}/productdetails/${slug}`);
  }
  saveProduct(values: IProductRequest) {
    return this.http.post(
      `${this.APIUrl}`,
      JSON.stringify(values),
      this.services.headers
    );
  }

 

  getProductCategories(filter?: any) {
    if (!filter) filter = 'category';
    return this.http.get(`${this.APIUrl}/category?f=${filter}`);
  }
  getProductCategoryDetails(id: number) {
      return this.http.put(
        `${this.APIUrl}/category/${id}`,
        this.services.headers
      );
  }
  saveProductCategory(values: IProductCategoryRequest) {
    return this.http.post(
      `${this.APIUrl}/category`,
      JSON.stringify(values),
      this.services.headers
    );
  }
  mapProductCategory(request:IMapProductCategoryRequest) {
    return this.http.post(
      `${this.APIUrl}/mapCategory`,
      JSON.stringify(request),
      this.services.headers
    );
  }
 
  deleteProductCategory(categoryId?: string) {
    return this.http.delete(
      `${this.APIUrl}/category/${categoryId}`,
      this.services.headers
    );
  }
  mapProductForm(request:IUpdateProductFormRequest) {
    return this.http.post(
      `${this.APIUrl}/mapForm`,
      JSON.stringify(request),
      this.services.headers
    );
  }
  

 
}
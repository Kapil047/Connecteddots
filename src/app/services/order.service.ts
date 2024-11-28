import { Injectable } from "@angular/core";
import { ServiceService } from "./service.service";
import { HttpClient } from "@angular/common/http";
import { Order } from "../models/order.model";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class OrderService {
  API_URL = `${this.services.APIUrl}/order`;

  constructor(private services: ServiceService, private http: HttpClient) {}

  details(id: string):any {
    return this.http.get(`${this.API_URL}/${id}`);
  }
  save(orderDetails:any):any {
    console.log("", orderDetails);
    return this.http.post(`${this.API_URL}`,JSON.stringify(orderDetails),this.services.headers);
  }
}

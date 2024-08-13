import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import moment from "moment";
import { ApiService } from "./api-service.service";

@Injectable({
  providedIn: "root",
})
export class ServiceService {
  allConfigs: { name: string; value: string }[] = [];
  headers = {
    headers: new HttpHeaders({
      "Content-Type": "application/json",
    }),
  };
  APIUrl = `${environment.coreAppURL}`;
  textColor: string = "";
  backgroundColor: string = "";
  mode: string = "";

  constructor(private http: HttpClient, private apiService:ApiService) {
    this.initialize();
  }
  private async initialize() {
    try {
      this.APIUrl = await this.determineAPIUrl();
      
      const key = "info"; // Replace with your actual key
      const data: any = await this.loadKey(key);
      if (data) {
        this.allConfigs = data;
        this.mode = this.allConfigs.find((x) => x.name == "mode")?.value ?? "";
      }
    } catch (error) {
      console.error("Error during initialization:", error);
    }
  }
  private async determineAPIUrl(): Promise<string> {
    // Example configuration mapping based on hostname
    const hostname = window.location.hostname;
    let apiUrl: string;

    // Fetch the configuration JSON (assuming you have a method in ApiService to do this)
    // const config = await this.apiService.getConfiguration();
    
    // if (config && config[hostname]) {
    //   apiUrl = config[hostname];
    // } else {
      apiUrl = environment.coreAppURL; // Fallback to default
    // }

    return apiUrl;
  }

  getInfo() {
    return this.http.get(`${this.APIUrl}/info`);
  }
  getTextColor() {
    return this.allConfigs.find((x) => x.name == "text.color")?.value;
  }
  getBackgroundColor() {
    return this.allConfigs.find((x) => x.name == "background.color")?.value;
  }
  logo(): string {
    return this.allConfigs.find((x) => x.name == "logo")?.value ?? "";
  }
  favicon(): string {
    return this.allConfigs.find((x) => x.name == "favicon")?.value ?? "";
  }

  UploadBlobFile(formData: any) {
    return this.http.post(this.APIUrl + "/file/upload", formData, {
      reportProgress: true,
      observe: "events",
    });
  }
  loadValues(key: string) {
    var value = localStorage.getItem(key);
    if (value) {
      const item = JSON.parse(value);
      if (moment().toDate() > item.expiry) {
        localStorage.removeItem(key);
      } else {
        return JSON.parse(item.item);
      }
    }
  }
  async loadKey(key: string) {
    try {
      // Check if the item exists in local storage
      // const cachedItemString = localStorage.getItem(key);
      // if (cachedItemString) {
      //   const cachedItem = JSON.parse(cachedItemString);

      //   // Check if the cached item is still valid
      //   if (moment().toDate() <= new Date(cachedItem.expiry)) {
      //     return cachedItem.item;
      //   }
      // }

      // If the item is not in cache or expired, fetch it from the API
      const url = `${this.APIUrl}/${key}`;
      const response = await this.http.get(url).toPromise();

      // if (response) {
      // Store the fetched item in local storage with a 12-hour expiry
      // const newItem = {
      //   item: JSON.stringify(response),
      //   expiry: moment().add(24, "hours").toDate(),
      // };
      // localStorage.setItem(key, JSON.stringify(newItem));
      return response;
      // }
    } catch (error) {
      // Handle any errors and log them
      console.error("Error occurred:", error);
      throw error;
    }
  }

  saveConfiguration(key: string, value: any) {
    localStorage.removeItem("info");
    return this.http.put(
      `${this.APIUrl}/${key}`,
      JSON.stringify(value),
      this.headers
    );
  }
}

import {
  HttpClientModule,
  HTTP_INTERCEPTORS,
  HttpClient,
} from "@angular/common/http";
import { Component, Inject, inject } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ServiceService } from "./services/service.service";
import { DOCUMENT } from "@angular/common";
import { QuillModule } from "ngx-quill";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    RouterOutlet,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    QuillModule,
  ],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  http = inject(HttpClient);
  title = "etdashboard";
  constructor(
    private services: ServiceService,
    @Inject(DOCUMENT) private _document: HTMLDocument
  ) {}
  async ngOnInit() {
   
  }

  async ngAfterViewInit() {
    try {
      const logo = await this.services.logo();
      let favicon = await this.services.favicon();
      if (!favicon) favicon = logo;
      if (favicon) {
        this._document
          .getElementById("appFavicon")!
          .setAttribute("href", favicon);
      } else {
        console.error("Favicon element not found.");
      }
    } catch (error) {
      console.error("Error setting favicon:", error);
    }
  }
}

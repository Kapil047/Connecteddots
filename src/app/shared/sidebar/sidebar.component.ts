import { Component, Input } from "@angular/core";
import { ISidenav } from "../../models/helper.model";
import { DomSanitizer } from "@angular/platform-browser";
import { Router, RouterModule, ActivatedRoute } from "@angular/router";
import { parseJwt } from "../../helpers/utils";
import { CommonModule } from "@angular/common";
import { ServiceService } from "../../services/service.service";
import { AuthService } from "../../services/auth.service";
import { SettingsService } from "../../services/settings.service";

@Component({
  selector: "app-sidebar",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./sidebar.component.html",
  styleUrl: "./sidebar.component.scss",
})
export class SidebarComponent {
  @Input() type: any;
  @Input() showMenu: any;
  sideNav: ISidenav[] = [];

  constructor(
    private sanitizer: DomSanitizer,
    public services: ServiceService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private settingsService: SettingsService
  ) {}
  customer: any;
  async ngOnInit() {
    if (this.type == "admin") {
      let token: any = localStorage.getItem("userToken");
      this.customer = parseJwt(token);
      if (!this.customer) this.router.navigateByUrl("/login/admin");

      let allNav = [
        {
          id: 0,
          title: "Dashboard",
          display: false,
          path: "/admin",
          pageName: "dashboard",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>`
          ),
        },
        {
          id: 1,
          display: false,
          title: "Customer",
          pageName: "customer",
          path: "/customer/list",
          icon: this.sanitizer
            .bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
          </svg>           
        `),
        },
        {
          id: 2,
          title: "Users",
          display: false,
          pageName: "users",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>   `
          ),
          child: [
            {
              id: 0,
              title: "Users",
              path: "/user/list",
              display: false,
              pageName: "users",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },

            {
              id: 1,
              title: "Pages in Roles",
              display: false,
              path: "/pages-in-roles",
              pageName: "pages-in-roles",
            },
          ],
        },
        {
          id: 3,
          title: "Email Manager",
          pageName: "email-manager",
          display: false,
          path: "/emailmanager/list",
          icon: this.sanitizer
            .bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25" />
          </svg>
          `),
        },
        {
          id: 4,
          title: "Content Management",
          display: false,
          pageName: "content-management",
          icon: this.sanitizer
            .bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>                
        `),
          child: [
            {
              id: 0,
              title: "Topics(pages)",
              display: false,
              pageName: "topics",
              path: "/topic/list",
            },
          ],
        },
        {
          id: 5,
          title: "Category",
          path:"/category",
          display: false,
          pageName: "user-category",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5" />
          </svg>
          
          `
          ),
        },
        {
          id: 6,
          title: "Catalogue",
          display: false,
          pageName: "catalogue",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5" />
          </svg>
          
          `
          ),
          child: [
           
            {
              id: 0,
              display: false,
              title: "Categories",
              path: "/product-category/list",
              pageName: "categories",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
            {
              id: 1,
              display: false,
              title: "Products",
              path: "/product/list",
              pageName: "products",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
          ],
        },
        {
          id: 7,
          title: "Forms",
          pageName: "forms",
          display: false,
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
          </svg>          
          `
          ),
          child: [
            {
              id: 0,
              title: "Forms List",
              path: "/forms/list",
              pageName: "forms",
              display: false,
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
            {
              id: 1,
              title: "Questions",
              path: "/questions/list",
              pageName: "questions",
              display: false,
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
          ],
        },
        {
          id: 8,
          title: "Leads",
          path: "/leads/list",
          pageName: "leads",
          display: false,
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
          </svg>
          
          `
          ),
        },
        {
          id: 9,
          title: "Purchase Order",
          path: "/po/list",
          display: false,
          pageName: "purchase-order",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
            </svg>
            
            `
          ),
        },
        {
          id: 10,
          title: "Settings",
          display: false,
          pageName: "settings",
          icon: this.sanitizer.bypassSecurityTrustHtml(
            `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077 1.41-.513m14.095-5.13 1.41-.513M5.106 17.785l1.15-.964m11.49-9.642 1.149-.964M7.501 19.795l.75-1.3m7.5-12.99.75-1.3m-6.063 16.658.26-1.477m2.605-14.772.26-1.477m0 17.726-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205 12 12m6.894 5.785-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
          </svg>
          `
          ),
          child: [
            {
              id: 0,
              title: "Lead Status",
              display: false,
              path: "/leadstatus/list",
              pageName: "lead-status",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
            {
              id: 1,
              title: "Countries",
              display: false,
              path: "/countries/list",
              pageName: "countries",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
            {
              id: 2,
              title: "Assign Role",
              display: false,
              path: "/assignrole/list",
              pageName: "assign-role",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
            {
              id: 3,
              title: "All Settings",
              display: false,
              path: "/allSettings/list",
              pageName: "all-settings",
              icon: this.sanitizer.bypassSecurityTrustHtml(
                `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`
              ),
            },
          ],
        },
        {
          id: 11,
          title: "Traceability",
          pageName: "traceability",
          display: false,
          path: "/traceability/list",
          icon: this.sanitizer
            .bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25" />
          </svg>
          `),
        },
      ];

      var userDetails = this.authService.getLoggedinUserDetails();
      let pages: any = [];
      JSON.parse(userDetails.Roles).forEach((role: any) => {
        pages.push(...role.Pages);
      });
// Set display to false for all items initially
allNav.forEach((m: any) => (m.display = false));

// Loop through allNav to determine which items to display
allNav.forEach((sideNav: any) => {
  // Check if the parent sideNav should be displayed
  if (
    pages.some(
      (p: any) => p.name.toLowerCase() === sideNav.pageName.toLowerCase()
    )
  ) {
    sideNav.display = true; // Display the parent sideNav
    // Loop through child items of the parent sideNav
    sideNav.child?.forEach((ch: any) => {
      // Check if the child should be displayed
      if (
        pages.some(
          (p: any) => p.name.toLowerCase() === ch.pageName.toLowerCase()
        )
      ) {
        ch.display = true; // Display the child
      } else {
        ch.display = false; // Do not display the child
      }

      // If there are grandchildren, check and display them if necessary
      if (ch.child !== undefined) {
        ch.child.forEach((_ch: any) => {
          if (
            pages.some(
              (p: any) => p.name.toLowerCase() === _ch.pageName.toLowerCase()
            )
          ) {
            _ch.display = true; // Display the grandchild
            ch.display = true; // Ensure the child is displayed if any grandchild is displayed
            sideNav.display = true; // Ensure the parent sideNav is displayed if any grandchild is displayed
          } else {
            _ch.display = false; // Do not display the grandchild
          }
        });
      }
    });
  } else {
    // If the parent sideNav should not be displayed, check its children
    sideNav.child?.forEach((ch: any) => {
      // Check if the child should be displayed based on its own pageName
      if (
        pages.some(
          (p: any) => p.name.toLowerCase() === ch.pageName.toLowerCase()
        )
      ) {
        ch.display = true; // Display the child
        sideNav.display = true; // Ensure the parent sideNav is displayed if any child is displayed
        // If there are grandchildren, check and display them if necessary
        if (ch.child !== undefined) {
          ch.child.forEach((_ch: any) => {
            if (
              pages.some(
                (p: any) =>
                  p.name.toLowerCase() === _ch.pageName.toLowerCase()
              )
            ) {
              _ch.display = true; // Display the grandchild
              ch.display = true; // Ensure the child is displayed if any grandchild is displayed
              sideNav.display = true; // Ensure the parent sideNav is displayed if any grandchild is displayed
            } else {
              _ch.display = false; // Do not display the grandchild
            }
          });
        }
      } else {
        ch.display = false; // Do not display the child
      }
    });
  }
});
// Assuming `this.router.url` represents the current URL path, find the corresponding sideNav item and expand it
let index = this.sideNav.find((item) => item.path === this.router.url)?.id;
if (index) {
  this.expand(index);
}
// this.sideNav = allNav.filter((x) => x.display);


// Filter parent items (sideNav) based on display property
this.sideNav = allNav.filter((x: any) => {
  if (x.display) {
    // Filter child items (ch) based on display property
    if (x.child) {
      x.child = x.child.filter((ch: any) => {
        if (ch.display) {
          // Filter grandchildren items (_ch) based on display property
          if (ch.children) {
            ch.children = ch.children.filter((_ch: any) => _ch.display);
          }
          return true;
        }
        return false;
      });

      // Check if any children are displayed, otherwise exclude parent
      if (x.child.length > 0) {
        return true;
      } else {
        return false;
      }
    } else {
      return true; // Include parent if no children or children are filtered
    }
  }
  return false; // Exclude parent if display is false
});
    }

    this.logo = await this.services.logo();
  }
  expandedIndex = 0;
  expand(index: any) {
    const item = this.sideNav[index];
    if (item.path && !item.child) {
      this.expandedIndex = index;
      this.showMenu = false;
      this.router.navigateByUrl(item.path);
    } else {
      if (this.expandedIndex == index) this.expandedIndex = -1;
      else this.expandedIndex = index;
    }
  }
  logout() {
    if (this.type == "admin") {
      localStorage.removeItem("userToken");
      localStorage.removeItem("Mode")
    }
  }
  logo!: string;
}

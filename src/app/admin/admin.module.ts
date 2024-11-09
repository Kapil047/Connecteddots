import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { CustomersComponent } from "./customers/customers.component";
import { UserComponent } from "../user/user.component";
import { LoginComponent } from "../shared/login/login.component";
import { PagesinrolesComponent } from "./pagesinroles/pagesinroles.component";
import { SettingsComponent } from "./settings/settings.component";
import { TopicComponent } from "./topic/topic.component";
import { CountryComponent } from "./country/country.component";
import { EmailmanagerComponent } from "./emailmanager/emailmanager.component";

import { MatProgressBarModule } from "@angular/material/progress-bar";

import { MatTabsModule } from "@angular/material/tabs";
import { UploadUsingLinkComponent } from "../dialog/upload-using-link/upload-using-link.component";

import { QuillModule } from "ngx-quill";
import { ProductCategoryComponent } from "./product-category/product-category.component";
import { ProductComponent } from "./product/product.component";
import { PropertiesComponent } from "./properties/properties.component";
import { PropertyPostComponent } from "./property-post/property-post.component";
import { LeadsComponent } from "./leads/leads.component";
import { AllSettingsComponent } from "./all-settings/all-settings.component";
import { FormsComponent } from "./forms/forms.component";
import { QuestionsComponent } from "./questions/questions.component";
import { AddOptionsComponent } from "../dialog/add-options/add-options.component";
import { ViewQuestionsComponent } from "./view-questions/view-questions.component";
import { CountriesComponent } from "./countries/countries.component";
import { LeadStatusComponent } from "./lead-status/lead-status.component";
import { StateComponent } from "./state/state.component";
import { ProductSearchComponent } from "../dialog/product-search/product-search.component";
import { CategoryComponent } from "./category/category.component";
import { AddPropertyComponent } from "../add-property/add-property.component";
import { MatDialogModule } from "@angular/material/dialog";
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import {AsyncPipe} from '@angular/common';

import { AddCustomerComponent } from "../add-customer/add-customer.component";
import { ViewcitiesComponent } from "../viewcities/viewcities.component";
import { DataTablesModule } from "angular-datatables";
import { SubmissionsComponent } from "./submissions/submissions.component";
import { AssignRoleComponent } from "./assign-role/assign-role.component";
import { TraceabilityComponent } from "./traceability/traceability.component";
import { TraceabilityProcessComponent } from "../traceability-process/traceability-process.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TreenodeComponent } from "../shared/treenode/treenode.component";
import { AddProcessComponent } from "../add-process/add-process.component";

const routes: Routes = [
  {
    path: "",
    redirectTo: "/dashboard",
    pathMatch: "full",
    title: "Dashboard",
  },
  {
    path: "dashboard",
    component: DashboardComponent,
    pathMatch: "full",
    title: "Dashboard",
  },
  {
    path: "customer/:action",
    component: CustomersComponent,
    title: "Customer",
  },
  {
    path: "customer/:action/:id",
    component: CustomersComponent,
    title: "Customer",
  },
  {
    path: "pages-in-roles",
    component: PagesinrolesComponent,
    pathMatch: "full",
  },
  {
    path: "email-manager",
    redirectTo: "emailmanager/list",
    pathMatch: "full",
  },
  {
    path: "email-manager/:action/:id",
    component: EmailmanagerComponent,
    title: "Email Manager",
  },
  {
    path: "emailmanager/:action",
    component: EmailmanagerComponent,
    title: "Email Manager",
  },
  {
    path: "traceability",
    redirectTo: "traceability/list",
    pathMatch: "full",
  },
  {
    path: "traceability/:action/:id",
    component: TraceabilityComponent,
    title: "traceability",
  },
  {
    path: "traceability/:action",
    component: TraceabilityComponent,
    title: "traceability",
  },
  {
    path: "settings",
    component: SettingsComponent,
    title: "Settings",
  },
  {
    path: "settings/country/:action",
    component: CountryComponent,
    title: "Country",
  },
  {
    path: "settings/country/:action/:id",
    component: CountryComponent,
    title: "Country",
  },
  {
    path: "topic/:action",
    component: TopicComponent,
    title: "Topic",
  },
  {
    path: "topic/:action/:id",
    component: TopicComponent,
    title: "Topic",
  },
  {
    path: "user/:action",
    component: UserComponent,
    title: "User",
  },
  {
    path: "user/:action/:id",
    component: UserComponent,
    title: "User",
  },
  {
    path: "product-category/:action",
    component: ProductCategoryComponent,
    title: "Category",
  },
  {
    path: "product-category/:action/:id",
    component: ProductCategoryComponent,
    title: "Category",
  },
  {
    path: "product/:action",
    component: ProductComponent,
    title: "Product",
  },
  {
    path: "product/:action/:id",
    component: ProductComponent,
    title: "Product",
  },
  {
    path: "forms/:action",
    component: FormsComponent,
    title: "Forms",
  },
  {
    path: "forms/:action/:id",
    component: FormsComponent,
    title: "Forms",
  },
  {
    path: "questions/:action",
    component: QuestionsComponent,
    title: "Forms",
  },
  {
    path: "questions/:action/:id",
    component: QuestionsComponent,
    title: "Forms",
  },
  {
    path: "allSettings/:action",
    component: AllSettingsComponent,
    title: "All Settings",
  },
  {
    path: "allSettings/:action/:id",
    component: AllSettingsComponent,
    title: "All Settings",
  },
  {
    path: "countries/:action",
    component: CountriesComponent,
    title: "Countries",
  },
  {
    path: "countries/:action/:id",
    component: CountriesComponent,
    title: "Countries",
  },
  {
    path: "leadstatus/:action",
    component: LeadStatusComponent,
    title: "Lead Status",
  },
  {
    path: "leadstatus/:action/:id",
    component: LeadStatusComponent,
    title: "Lead Status",
  },
  {
    path: "properties/:action",
    component: PropertiesComponent,
    title: "properties",
  },
  {
    path: "properties/:action/:id",
    component: PropertiesComponent,
    title: "properties",
  },
  {
    path: "leads/:action/:id",
    component: LeadsComponent,
    title: "Leads",
  },
  {
    path: "leads/:action",
    component: LeadsComponent,
    title: "Leads",
  },
  {
    path: "submissions/:id",
    component: SubmissionsComponent,
    title: "Submissions",
  },
  {
    path: "category",
    component: CategoryComponent,
    title: "Category",
  },
  {
    path: "assignrole/:action",
    component: AssignRoleComponent,
    title: "Assign Roles",
  },
  {
    path: "assignrole/:action/:id",
    component: AssignRoleComponent,
    title: "Assign Roles",
  },
  // {
  //   path: "view/:action/:id",
  //   component: ViewQuestionsComponent,
  //   title: "Quiz",
  // },
];

const quillmodules = {
  toolbar: [
    ["bold", "italic", "underline", "strike"], // toggled buttons
    ["blockquote", "code-block"],

    [{ header: 1 }, { header: 2 }], // custom button values
    [{ list: "ordered" }, { list: "bullet" }],
    [{ script: "sub" }, { script: "super" }], // superscript/subscript
    [{ indent: "-1" }, { indent: "+1" }], // outdent/indent
    [{ direction: "rtl" }], // text direction

    [{ size: ["small", false, "large", "huge"] }], // custom dropdown
    [{ header: [1, 2, 3, 4, 5, 6, false] }],

    [{ color: [] }, { background: [] }], // dropdown with defaults from theme
    [{ font: [] }],
    [{ align: [] }],

    ["clean"], // remove formatting button

    ["link", "image", "video"], // link and image, video
  ],
};
@NgModule({
  declarations: [
    DashboardComponent,
    TopicComponent,
    EmailmanagerComponent,
    TraceabilityComponent,
    CustomersComponent,
    PagesinrolesComponent,
    UploadUsingLinkComponent,
    LeadsComponent,
    ProductCategoryComponent,
    ProductComponent,
    PropertiesComponent,
    PropertyPostComponent,
    AllSettingsComponent,
    FormsComponent,
    QuestionsComponent,
    AddOptionsComponent,
    ViewQuestionsComponent,
    CountriesComponent,
    LeadStatusComponent,
    StateComponent,
    ProductSearchComponent,
    CategoryComponent,
    AddPropertyComponent,
    AddCustomerComponent,
    ViewcitiesComponent,
    SubmissionsComponent,
    AssignRoleComponent,
    TraceabilityProcessComponent,
    AddProcessComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatProgressBarModule,
    MatTabsModule,
    MatDialogModule,
    MatAutocompleteModule,
    MatInputModule,
    MatFormFieldModule,
    MatOptionModule,
    AsyncPipe,
    RouterModule.forChild(routes),
    QuillModule.forRoot({
        modules: {
            syntax: false,
            toolbar: quillmodules.toolbar,
        },
    }),
    DataTablesModule,
    TreenodeComponent
],
  exports: [],
})
export class AdminModule {}

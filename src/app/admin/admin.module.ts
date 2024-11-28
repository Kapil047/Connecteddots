import { NgModule } from "@angular/core";
import { CommonModule, DatePipe } from "@angular/common";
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
import { PropertyPostComponent } from "./property-post/property-post.component";
import { AllSettingsComponent } from "./all-settings/all-settings.component";
import { FormsComponent } from "./forms/forms.component";
import { QuestionsComponent } from "./questions/questions.component";
import { AddOptionsComponent } from "../dialog/add-options/add-options.component";
import { ViewQuestionsComponent } from "./view-questions/view-questions.component";
import { CountriesComponent } from "./countries/countries.component";
import { StateComponent } from "./state/state.component";
import { ProductSearchComponent } from "../dialog/product-search/product-search.component";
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
import { FileUploaderComponent } from "../shared/file-uploader/file-uploader.component";
import { PurchaseOrderComponent } from "../purchase-order/purchase-order.component";
import { AddPurchaseOrderComponent } from "../add-purchase-order/add-purchase-order.component";
import { routes } from "../admin/admin.routes";
import { AddOrderItemComponent } from "../dialog/add-order-item/add-order-item.component";
import {MatTooltipModule} from '@angular/material/tooltip';
import { LineItemsComponent } from "../line-items/line-items.component";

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
    ProductCategoryComponent,
    ProductComponent,
    PropertyPostComponent,
    AllSettingsComponent,
    FormsComponent,
    QuestionsComponent,
    AddOptionsComponent,
    ViewQuestionsComponent,
    CountriesComponent,
    StateComponent,
    ProductSearchComponent,
    AddCustomerComponent,
    ViewcitiesComponent,
    SubmissionsComponent,
    AssignRoleComponent,
    TraceabilityProcessComponent,
    AddProcessComponent,
    FileUploaderComponent,
    PurchaseOrderComponent,
    AddPurchaseOrderComponent,
    TreenodeComponent,
    AddOrderItemComponent,
    LineItemsComponent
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
    MatTooltipModule,
],
providers: [DatePipe],
  exports: [],
})
export class AdminModule {}

import { Routes } from "@angular/router";
import { PurchaseOrderComponent } from "../purchase-order/purchase-order.component";
import { UserComponent } from "../user/user.component";
import { AllSettingsComponent } from "./all-settings/all-settings.component";
import { AssignRoleComponent } from "./assign-role/assign-role.component";
import { CountriesComponent } from "./countries/countries.component";
import { CountryComponent } from "./country/country.component";
import { CustomersComponent } from "./customers/customers.component";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { EmailmanagerComponent } from "./emailmanager/emailmanager.component";
import { FormsComponent } from "./forms/forms.component";
import { PagesinrolesComponent } from "./pagesinroles/pagesinroles.component";
import { ProductCategoryComponent } from "./product-category/product-category.component";
import { ProductComponent } from "./product/product.component";
import { QuestionsComponent } from "./questions/questions.component";
import { SettingsComponent } from "./settings/settings.component";
import { SubmissionsComponent } from "./submissions/submissions.component";
import { TopicComponent } from "./topic/topic.component";
import { TraceabilityComponent } from "./traceability/traceability.component";

export const routes: Routes = [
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
    path: "traceability/:orderId/:orderItemGuid",
    component: TraceabilityComponent,
    title: "traceability",
  },
  {
    path: "traceability/list",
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
    path: "assignrole/:action",
    component: AssignRoleComponent,
    title: "Assign Roles",
  },
  {
    path: "assignrole/:action/:id",
    component: AssignRoleComponent,
    title: "Assign Roles",
  },
  {
    path: "po/:id",
    component: PurchaseOrderComponent,
    title: "Purchase Order",
  },
  {
    path: "po",
    component: PurchaseOrderComponent,
    title: "Purchase Order",
  },
];

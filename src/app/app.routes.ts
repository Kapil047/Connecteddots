import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { LoginComponent } from './shared/login/login.component';
import { RegisterComponent } from './shared/register/register.component';
import { ViewQuestionsComponent } from './admin/view-questions/view-questions.component';


export const routes: Routes = [
    {
      path: '',
      redirectTo:'login',
      pathMatch:'full'
    },
    // {
    //   path: '**',
    //   redirectTo:'login',
    //   pathMatch:'full'
    // },
    {
      path: 'login',
      component: LoginComponent,
      title:"Login"
    },
    {
      path: 'register',
      component: RegisterComponent,
      title:"Register"
    },
    {
      path: '',
      component: AdminLayoutComponent,
      loadChildren: () =>
        import('./admin/admin.module').then((m) => m.AdminModule),
    },
    {
    path: "view/:action/:id",
    component: ViewQuestionsComponent,
    title: "Form",
  },
];

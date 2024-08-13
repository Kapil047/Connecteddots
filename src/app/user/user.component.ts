import { Component ,Renderer2, ViewChild} from "@angular/core";

import { ActivatedRoute, Router } from "@angular/router";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { DataTablesResponse } from "../models/datatables-response.model";
import { IUserRequest } from "../models/user.model";
import { UserService } from "../services/user.service";
import Swal from "sweetalert2";
import { CommonModule } from "@angular/common";
import { IUpdateUserRolesRequest, MethodType } from "../models/auth.model";
import { AuthService } from "../services/auth.service";
import { ServiceService } from "../services/service.service";
import { HttpClient } from "@angular/common/http";
import { DataTableDirective, DataTablesModule } from "angular-datatables";
@Component({
  selector: "app-user",
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule,DataTablesModule],
  templateUrl: "./user.component.html",
  styleUrl: "./user.component.scss",
})
export class UserComponent {
  loading = true;
  action='';
  users: any = [];
  batches: any = [];
  user: any;
  selectedUserId: any;
  showUserForm = false;
  showPassword = false;
  userRoles: any = [];
  errors: string[] = [];
  dtOptions: any = {};
  userForm = this.fb.group({
    firstName: new FormControl("", [Validators.required]),
    parentUserId: new FormControl(""),
    lastName: new FormControl(""),
    password: new FormControl("", [Validators.required]),
    active: new FormControl(true),
    email: new FormControl("", [Validators.required]),
  });

  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService,
    private authService: AuthService,
    public services: ServiceService,
    private renderer: Renderer2,
    private httpClient:HttpClient,
  ) {}

  ngOnInit(): void {
    this.reload(); 
    this.loadTable();
   
    this.authService.getUserRoles().subscribe((res: any) => {
      this.userRoles = res;
        
    

    });
  }
  ngAfterViewInit(): void {
    this.datatableElement.dtInstance.then(dtInstance => {
      dtInstance.columns().every(function (this:any) {
        const that = this;
        // console.log('DataTable column:', that); 
        $('input', this.footer()).on('keyup change', function (event: Event) {
          const inputElement = event.target as HTMLInputElement;
          if (that.search() !== inputElement.value) {
            // console.log('Search value:', inputElement.value);
            that
              .search(inputElement.value)
              .draw();
          }
        });
      });
    });
  }
  
  
loadTable() {
    const that = this;
    this.dtOptions = {
      serverSide: true,
      ajax: (dataTablesParameters: any, callback: any) => {

        that.httpClient.post<DataTablesResponse>(`${this.userService.APIUrl}/records`, dataTablesParameters, {})
          .subscribe(
            (resp) => {
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsFiltered,
                data: resp.data,
              });
              that.attachEventListeners();
            },
            (error) => {
              console.error('Server error response:', error); // Log the error response
            }
          );
      },
      columns: [
        {
          title: "Name",
          data: 'firstName',
          render: function(data: any, type: any, row: any) {
            return `${row.firstName} ${row.lastName}`;
          }
        },
        { title: "UserName", data: "username" },
        {
          title: "Role",
          data: 'roles',
         
        },
        { title: "ReportingTo", data: "parentUser" },
        { title: "Active", data: "active" },
        {
          title: "Actions",
          data: 'actions', // Add a placeholder data field to avoid validation errors
          render: function (data: any, type: any, row: any) {
            return `
             <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.guid}">Edit</button>
            
            `;
          }
        }
      ]
    };
  }
  attachEventListeners() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');

    editButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.editUser(guid));
      }
    });

    // deleteButtons.forEach(button => {
    //   const guid = button.getAttribute('data-guid');
    //   if (guid) {
    //     this.renderer.listen(button, 'click', () => this.deleteCustomer(guid));
    //   }
    // });
  }
  // reload() {
  //   this.route.params.subscribe((param: any) => {
  //     var action = param["action"];
  //     this.userService.getUsers().subscribe((users: any) => {
  //       this.loading = false;
  //       this.users = users;

  //       if (action == "list") {
  //         this.showUserForm = false;
  //         this.selectedUserId=undefined
          
  //       } else if (action == "edit") {
  //         const id = param["id"];
  //         this.selectedUserId = id;
  //         this.loading = true;
  //         this.userService.getDetails(id).subscribe((res: any) => {
  //           this.user = res;
  //           this.loading = false;
  //           this.showUserForm = true;
  //           this.userForm.controls.firstName.setValue(res.firstName);
  //           this.userForm.controls.lastName.setValue(res.lastName);

  //           this.userForm.controls.parentUserId.setValue(
  //             res.parentUserGuid ?? ""
  //           );
  //           this.userForm.controls.password.setValue(res.passwords[0].password);
  //           this.userForm.controls.email.setValue(res.username);
  //           this.userForm.controls.active.setValue(res.active);
  //           this.authService.getUserRoles().subscribe((res: any) => {
  //             this.userRoles = res;
                
            
        
            
  //           this.userRoles.forEach((_role: any) => {
  //             _role.checked = res.roles.some((x: any) => x.id == _role.id);
  //           });
  //         })
  //         });
  //       }
  //     });
  //   });
  // }
  reload() {
    this.route.params.subscribe((param: any) => {
      const action = param["action"];
      this.userService.getUsers().subscribe((users: any) => {
        this.loading = false;
        this.users = users;
  
        if (action == "list") {
          this.showUserForm = false;
          this.selectedUserId = undefined;
        } else if (action == "edit") {
          const id = param["id"];
          this.selectedUserId = id;
          this.loading = true;
          this.userService.getDetails(id).subscribe((res: any) => {
            this.user = res;
            this.loading = false;
            this.showUserForm = true;
            this.userForm.controls.firstName.setValue(res.firstName);
            this.userForm.controls.lastName.setValue(res.lastName);
            this.userForm.controls.parentUserId.setValue(res.parentUserGuid ?? "");
            this.userForm.controls.password.setValue(res.passwords[0].password);
            this.userForm.controls.email.setValue(res.username);
            this.userForm.controls.active.setValue(res.active);
  
            this.authService.getUserRoles().subscribe((roles: any) => {
              this.userRoles = roles;
              this.userRoles.forEach((role: any) => {
                role.checked = res.roles.some((userRole: any) => userRole.id === role.id);
              });
            });
          });
        }
      });
    });
  }
  
  add() {
    this.showUserForm = true;
  }
  save() {
    if (this.userForm.invalid) {
      this.errors = [];
      Object.keys(this.userForm.controls).forEach((key) => {
        const controlErrors: any = this.userForm.get(key)?.errors;
        if (controlErrors != null) {
          Object.keys(controlErrors).forEach((keyError) => {
            this.errors.push(key + " : " + keyError.toLocaleUpperCase());
          });
        }
        return;
      });
    } else {
      if (
        this.userForm.controls.firstName.value &&
        this.userForm.controls.password.value
      ) {
        var request: IUserRequest = {
          guid: this.selectedUserId,
          active: this.userForm.controls.active.value ?? false,
          firstName: this.userForm.controls.firstName.value,
          lastName: this.userForm.controls.lastName.value ?? "",
          password: this.userForm.controls.password.value,
          userName: this.userForm.controls.email.value ?? undefined,
          parentUserId: this.userForm.controls.parentUserId.value ?? undefined,
        };

        if (
          this.userForm.controls.parentUserId.value &&
          this.userForm.controls.parentUserId.value != "0"
        ) {
          request.parentUserId = this.userForm.controls.parentUserId.value;
        }
        this.loading = true;
        this.userService.save(request).subscribe(
          (res: any) => {
            this.loading = false;
            Swal.fire({
              icon: "success",
              title: "Successfully saved",
              showConfirmButton: true,
              confirmButtonColor: "#81C784",
            });
            this.router.navigateByUrl(`/user/edit/${res.message.guid}`);
          },
          (error: any) => {
            this.loading = false;

            if (error.error == "DUPLICATE") {
              Swal.fire({
                icon: "error",
                title: "Username already registered",
                showConfirmButton: true,
                confirmButtonColor: "#81C784",
              });
            }
          }
        );
      }
    }
  }
  // toggleRole(role: any) {
  //   if (this.selectedUserId) {
  //     var request: IUpdateUserRolesRequest = {
  //       action: role.checked ? MethodType.insert : MethodType.delete,
  //       roleId: role.id,
  //       UserId: this.selectedUserId,
  //     };
  //     this.loading = true;
  //     this.authService.updateRoles(request).subscribe((res: any) => {
  //       this.loading = false;
  //     });
  //   }
  // }

  toggleRole(role: any) {
    if (this.selectedUserId) {
      const request: IUpdateUserRolesRequest = {
        action: role.checked ? MethodType.insert : MethodType.delete,
        roleId: role.id,
        UserId: this.selectedUserId,
      };
      this.loading = true;
      this.authService.updateRoles(request).subscribe(() => {
        this.loading = false;
      });
    }
  }
  
  resetAll() {
    // this.selectedUserId = undefined;
    this.showUserForm = false;
    this.router.navigateByUrl("/user/list");
  }
  // edit(id: any) {
  //   // if (section == 'customer') {
  //   this.router.navigateByUrl(`/user/edit/${id}`);
  //   // }
  // }
  
  editUser(guid: string) {
    
    this.router.navigate(['/user/edit', guid]);
  }
  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      confirmButtonColor: "#81C784",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedUserId) {
        this.loading = true;
        this.userService.delete(this.selectedUserId).subscribe(
          (res: any) => {
          Swal.fire({
            icon: "success",
            title: "Successfully deleted",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          this.loading=false;
              this.resetAll();
        });
        () => {
          Swal.fire({
            icon: "info",
            title: "The product can't be deleted. It has associated items.",
            showConfirmButton: true,
          });
        }
      }
      }
    });
  }
  changePassword() {
    // ;
    if (this.selectedUserId) {
      var values: any = {
        id: this.selectedUserId,
        password: this.userForm.controls.password.value ?? "",
      };
      this.loading = true;
      this.userService.updatePassword(values).subscribe((res) => {
        this.loading = false;
        Swal.fire({
          icon: "success",
          title: "Successfully saved",
          showConfirmButton: true,
          confirmButtonColor: "#81C784",
        });
      });
    }
  }
}

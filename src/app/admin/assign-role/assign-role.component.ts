import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import Swal from "sweetalert2";
import { SettingsService } from "../../services/settings.service";
import { AuthService } from "../../services/auth.service";
import { IAddAssignRole, IAddUserRole } from "../../models/assign-role.model";
import { ServiceService } from "../../services/service.service";

@Component({
  selector: "app-assign-role",
  templateUrl: "./assign-role.component.html",
  styleUrls: ["./assign-role.component.css"],
})
export class AssignRoleComponent implements OnInit {
  errors: string[] = [];
  loading = true;
  action = "";
  showUserRoleForm = false;
  selectedAssignRoleId: any;
  parentRoleId = 4;  // Set the appropriate parent role id
  userRoles: any = [];
  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    systemName: new FormControl("", [Validators.required]),
    isSystemRole: new FormControl(false, [Validators.required]),
  });
  selectedLeadStatusId: number | undefined;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private settingsService: SettingsService,
    private authService: AuthService,
    public services: ServiceService,

  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.route.params.subscribe((param: any) => {
      this.loading = true;
      this.authService.getUserRoles().subscribe((res) => {
        this.loading = false;
        this.userRoles = res;
        this.action = param["action"];
        if (this.action == "list") {
          this.showUserRoleForm = false;
        } else if (this.action == "edit") {
          const id = param["id"];
          this.selectedAssignRoleId = id;
          this.showUserRoleForm = true;
          this.loadRoleDetails(id);
        }
      });
    });
  }

  loadRoleDetails(id: any) {
    this.settingsService.editAssignRole(id).subscribe((roleDetails: any) => {
      if (roleDetails) {
        this.valuesForm.controls.name.setValue(roleDetails.name);
        this.valuesForm.controls.systemName.setValue(roleDetails.systemName);
        this.valuesForm.controls.isSystemRole.setValue(
          roleDetails.isSystemRole
        );

        // Update the userRoles array with the checked state
        this.userRoles.forEach((userRole: any) => {
          userRole.checked = roleDetails.roles.some(
            (role: any) => role.id === userRole.id
          );
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Role not found",
          showConfirmButton: true,
        });
      }
    });
  }

  add() {
    this.showUserRoleForm = true;
  }

  save() {
    this.loading = true;
    const request: IAddUserRole = {
      id: this.selectedAssignRoleId,
      name: this.valuesForm.controls.name.value ?? "",
      systemName: this.valuesForm.controls.systemName.value ?? "",
      isSystemRole: false,
    };
    this.settingsService.addUserRole(request).subscribe((res) => {
      this.loading = false;
      if (res) {
        Swal.fire({
          icon: "success",
          title: "Successfully saved",
          showConfirmButton: true,
        });
        this.router.navigateByUrl(`/assignrole/list`);
        this.reload();
      }
    });
  }

  edit(id: any) {
    this.router.navigateByUrl(`/assignrole/edit/${id}`);
  }

  resetAll() {
    this.selectedAssignRoleId = undefined;
    this.showUserRoleForm = false;
    this.router.navigateByUrl("/assignrole/list");
  }

  onCheckboxChange(item: any) {
    const payload: IAddAssignRole = {
      parentRoleId: Number(this.selectedAssignRoleId),
      roleId: item.id,
      action: item.checked ? "insert" : "delete",
    };

    this.settingsService.addAssignRole(payload).subscribe((res) => {
      this.loading = false;
      if (res) {
        Swal.fire({
          icon: "success",
          title: "Successfully saved",
          showConfirmButton: true,
        });
        this.reload();
      }
    });
  }

  selectAllPages(event: any) {
    this.userRoles.forEach((element: any) => {
      element.checked = event.target.checked;
      this.onCheckboxChange(element); // Make API call for each item
    });
  }
}

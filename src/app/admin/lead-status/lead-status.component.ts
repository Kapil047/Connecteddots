import { Component } from "@angular/core";

import { ActivatedRoute, Router } from "@angular/router";
import { SettingsService } from "../../services/settings.service";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { ServiceService } from "../../services/service.service";
import Swal from "sweetalert2";
import { ISaveLeadStatusRequest } from "../../models/settings.model";
import { MatDialog } from "@angular/material/dialog";
import { LeadService } from "../../services/lead.service";
import { predicateBy } from "../../utils";

@Component({
  selector: "app-lead-status",
  templateUrl: "./lead-status.component.html",
  styleUrl: "./lead-status.component.css",
})
export class LeadStatusComponent {
  loading = true;
  action='';
  progress: any;
  showLeadStatusForm = false;
  leadStatuses: any = [];
  leadStatus: any;
  selectedLeadStatusId: any;
  errors: string[] = [];

  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    description: new FormControl(),
    active: new FormControl(false, [Validators.required]),
    parentstatus: new FormControl(""),
    previousStatusId: new FormControl(""),
    inputRequried: new FormControl(false),
    inputControlType: new FormControl("single-line"),
    inputNotes: new FormControl(),
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private leadsService: LeadService,
    public services: ServiceService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.route.params.subscribe((param: any) => {
      this.loading = true;
      this.leadsService.getLeadStatus().subscribe((res: any) => {
        this.loading = false;
        this.leadStatuses = res;
this.leadStatuses.sort(predicateBy("name"))
        this.action = param["action"];
        if (this.action == "list") {
          this.showLeadStatusForm = false;
        } else if (this.action == "edit") {
          const id = param["id"];
          this.selectedLeadStatusId = id;
          this.loading = true;
          this.showLeadStatusForm = true;
          this.leadsService.getLeadStatusDetails(id).subscribe((res: any) => {
            this.leadStatus = res;
            this.loading = false;
            this.showLeadStatusForm = true;
            this.valuesForm.controls.name.setValue(res.name);
            this.valuesForm.controls.description.setValue(res.description);
            this.valuesForm.controls.active.setValue(res.active);
            if(res.parentStatus)
            this.valuesForm.controls.parentstatus.setValue(
              res.parentStatus?.id
            );
            if(res.previousStatusId)
              this.valuesForm.controls.previousStatusId.setValue(res.previousStatusId);
            this.valuesForm.controls.inputRequried.setValue(res.inputRequried);
            this.valuesForm.controls.inputControlType.setValue(
              res.inputControlType
            );
            this.valuesForm.controls.inputNotes.setValue(res.inputNotes);
          });
        }
      });
    });
  }

  save() {
    if (this.valuesForm.invalid) {
      this.errors = [];
      Object.keys(this.valuesForm.controls).forEach((key) => {
        const controlErrors: any = this.valuesForm.get(key)?.errors;
        if (controlErrors != null) {
          Object.keys(controlErrors).forEach((keyError) => {
            this.errors.push(key + " : " + keyError.toLocaleUpperCase());
          });
        }
      });
      return;
    }

    var request: ISaveLeadStatusRequest = {
      id: this.selectedLeadStatusId,
      name: this.valuesForm.controls.name.value ?? undefined,
      description: this.valuesForm.controls.description.value ?? undefined,
      active: this.valuesForm.controls.active.value ?? false,
      parentId: this.valuesForm.controls.parentstatus.value=="" ? undefined:this.valuesForm.controls.parentstatus.value,
      previousStatusId: this.valuesForm.controls.previousStatusId.value=="" ? undefined:this.valuesForm.controls.previousStatusId.value,
      inputRequried: this.valuesForm.controls.inputRequried.value ?? false,
      inputControlType:
        this.valuesForm.controls.inputControlType.value ?? undefined,
      inputNotes: this.valuesForm.controls.inputNotes.value ?? undefined,
    };
    this.loading = true;
    this.leadsService.saveLeadStatus(request).subscribe(
      (res: any) => {
        this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          // this.router.navigateByUrl(`/customer/edit/${res.message.guid}`);
          this.router.navigateByUrl(`/leadstatus/list`);
          this.reload();
        }
      },
      (error: any) => {
        this.loading = false;

        if (error.error == "DUPLICATE_EMAIL") {
          Swal.fire({
            icon: "error",
            title: "Email Id already registered",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
        }
      }
    );
  }
  edit(id: any) {
    this.router.navigateByUrl(`/leadstatus/edit/${id}`);
  }

 
  add() {
    this.showLeadStatusForm = true;
  }
  resetAll() {
    this.selectedLeadStatusId = undefined;
    this.showLeadStatusForm = false;
    this.router.navigateByUrl("/leadstatus/list");
  }
  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedLeadStatusId) {
          this.loading = true;
          this.leadsService.deleteLead(this.selectedLeadStatusId).subscribe(
            (res: any) => {
              Swal.fire({
                icon: "success",
                title: "Successfully deleted",
                showConfirmButton: true,
              });
              this.loading=false;
              this.resetAll();

            },
            () => {
              Swal.fire({
                icon: "info",
                title: "The product can't be deleted. It has associated items.",
                showConfirmButton: true,
              });
            }
          );
        }
      }
    });
  }
}

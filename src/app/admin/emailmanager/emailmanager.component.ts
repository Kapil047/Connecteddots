import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ServiceService } from '../../services/service.service';
import { IEmailTemplateRequest } from '../../models/settings.model';
import { SettingsService } from '../../services/settings.service';


@Component({
  selector: 'app-emailmanager',
  templateUrl: './emailmanager.component.html',
  styleUrl: './emailmanager.component.scss'
})
export class EmailmanagerComponent {
  showForm = false;
  errors: string[] = [];
  selectedId = undefined;
  valuesForm = this.fb.group({
    name: new FormControl("", Validators.required),
    subject: new FormControl("", Validators.required),
    systemName: new FormControl("", Validators.required),
    sendTo: new FormControl(""),
    active: new FormControl(true, Validators.required),
    previewFirst: new FormControl(true, Validators.required),
    body: new FormControl(""),    
    toggleHTMLCode:new FormControl(false)
  });
  emailTemplates: any = [];
  loading = false;
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public services: ServiceService,
    private router: Router,
    private settingsService:SettingsService,
  ) {}

  ngOnInit(): void {
    this.reload();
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
        return;
      });
    } else {
      var request: IEmailTemplateRequest = {
        active: this.valuesForm.controls.active.value ?? false,
        systemName: this.valuesForm.controls.systemName.value??"",
        name: this.valuesForm.controls.name.value ?? "",
        previewFirst: this.valuesForm.controls.previewFirst.value ?? false,
        sendTo: this.valuesForm.controls.sendTo.value ?? "",
        subject: this.valuesForm.controls.subject.value ?? "",
        templateHTML: this.valuesForm.controls.body.value ?? "",
        id: this.selectedId,
      };
      this.settingsService.saveEmailTemplate(request).subscribe(() => {
        Swal.fire({
          icon: "success",
          title: "Successfully saved",
          showConfirmButton: true,
          confirmButtonColor: '#81C784'
        });
        this.router.navigateByUrl("/emailmanager/list");
        this.reload();
      });
    }
  }
  reload() {
    this.route.params.subscribe((param: any) => {
      var action = param["action"];
      if (action == "list") {
        this.settingsService.getEmailTemplates().subscribe((res: any) => {
          this.emailTemplates = res;
        });
      } else if (action == "edit") {
        const id = param["id"];
        this.loading = true;
        this.selectedId = id;
        this.showForm = true;
        this.settingsService.getEmailTemplateDetails(id).subscribe((res: any) => {
          
          this.loading = false;
          this.valuesForm.controls.name.setValue(res.name);
          this.valuesForm.controls.systemName.setValue(res.systemName);
          this.valuesForm.controls.active.setValue(res.active);
          this.valuesForm.controls.body.setValue(res.body);
          this.valuesForm.controls.sendTo.setValue(res.sendTo);
          this.valuesForm.controls.previewFirst.setValue(res.previewFirst);
          this.valuesForm.controls.active.setValue(res.active);
          this.valuesForm.controls.subject.setValue(res.subject);
          this.valuesForm.controls.body.setValue(res.templateHtml);
        });
      }
    });
  }
  edit(id: any) {
    this.router.navigateByUrl(`/emailmanager/edit/${id}`);
  }
  delete(id: any) {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      confirmButtonColor: '#81C784'
    }).then((result) => {
      if (result.isConfirmed) {
        this.settingsService.deleteEmailTemplate(id).subscribe(() => {
          this.reload();
        });
      }
    });
  }
  resetAll() {
    this.showForm = false;
    this.selectedId = undefined;
    this.router.navigateByUrl("/emailmanager/list");
    this.valuesForm.reset();
  }
}

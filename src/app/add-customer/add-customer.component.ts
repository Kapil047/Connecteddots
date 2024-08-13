import { Component, EventEmitter, Input, Optional, Output } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { CustomerService } from "../services/customer.service";
import Swal from "sweetalert2";
import { ICustomerDataRequest } from "../models/customer.model";
import { ServiceService } from "../services/service.service";
import { HttpEventType } from "@angular/common/http";
import { FileService } from "../services/file.service";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-add-customer",
  templateUrl: "./add-customer.component.html",
  styleUrl: "./add-customer.component.css",
})
export class AddCustomerComponent {
  @Input() selectedCustomerId!: string;
  @Input() action!: string;
  @Input()
  close!: any;
  @Output() closeChange = new EventEmitter<boolean>();
  photo: any = {};
  showPassword=false;
  loading = false;
  progress: any;
  valuesForm = this.fb.group({
    firstName: new FormControl("", [Validators.required]),
    lastName: new FormControl(""),
    password: new FormControl("", [Validators.required]),
    active: new FormControl(true),
    isTaxExempt: new FormControl(true),
    email: new FormControl("", [Validators.required]),
    emailToRevalidate: new FormControl("", [Validators.required]),
    adminComment: new FormControl(""),
    gender: new FormControl("male"),
    cellphone: new FormControl(""),
    batch: new FormControl(""),
    fatherName: new FormControl(""),
    motherName: new FormControl(""),
    dob: new FormControl(""),
    employment: new FormControl(""),
    annualIncome: new FormControl(""),
    communicationAddress: new FormControl(""),
    PermanentAddress: new FormControl(""),
  });

  constructor(
    private fb: FormBuilder,
    public services: ServiceService,
    private fileService: FileService,
    private customerService: CustomerService,
    @Optional() private dialogRef: MatDialogRef<AddCustomerComponent>

  ) {}
  ngOnInit() {
    this.customerService
      .getCustomerDetails(this.selectedCustomerId)
      .subscribe((res: any) => {
        this.valuesForm.controls.firstName.setValue(res.firstName);
        this.valuesForm.controls.lastName.setValue(res.lastName);
        this.valuesForm.controls.password.setValue(res.password);
        this.valuesForm.controls.active.setValue(res.active);
        this.valuesForm.controls.adminComment.setValue(res.adminComment);
        this.valuesForm.controls.isTaxExempt.setValue(res.isTaxExempt);
        this.valuesForm.controls.email.setValue(res.email);
        res.attributes.forEach((attribute: { key: string; value: string }) => {
          if (attribute.key == "Gender")
            this.valuesForm.controls.gender.setValue(attribute.value);
          if (attribute.key == "Mobile")
            this.valuesForm.controls.cellphone.setValue(attribute.value);
          if (attribute.key == "FatherName")
            this.valuesForm.controls.fatherName.setValue(attribute.value);
          if (attribute.key == "MotherName")
            this.valuesForm.controls.motherName.setValue(attribute.value);
          if (attribute.key == "DOB")
            this.valuesForm.controls.dob.setValue(attribute.value);
          if (attribute.key == "Employment")
            this.valuesForm.controls.employment.setValue(attribute.value);
          if (attribute.key == "AnnualIncome")
            this.valuesForm.controls.annualIncome.setValue(attribute.value);
          if (attribute.key == "CommunicationAddress")
            this.valuesForm.controls.communicationAddress.setValue(
              attribute.value
            );
          if (attribute.key == "PermanentAddress")
            this.valuesForm.controls.PermanentAddress.setValue(attribute.value);

          if (attribute.key == "Photo") this.photo ={url:attribute.value, name:attribute.value};

        });
      });
  }

  save() {
    var request: ICustomerDataRequest = {
      guid: this.selectedCustomerId,
      active: this.valuesForm.controls.active.value ?? false,
      firstName: this.valuesForm.controls.firstName.value ?? undefined,
      lastName: this.valuesForm.controls.lastName.value ?? undefined,
      password: this.valuesForm.controls.password.value ?? undefined,
      username: this.valuesForm.controls.email.value ?? undefined,
      // company: this.valuesForm.controls.company.value ?? undefined,
      adminComment: this.valuesForm.controls.adminComment.value ?? undefined,
      email: this.valuesForm.controls.email.value ?? undefined,
      emailToRevalidate:
        this.valuesForm.controls.emailToRevalidate.value ?? undefined,
      isTaxExempt: this.valuesForm.controls.isTaxExempt.value ?? false,
      // phone: this.valuesForm.controls.cellphone.value ?? undefined,
      gender: this.valuesForm.controls.gender.value ?? "",
      attributes: {
        Mobile: this.valuesForm.controls["cellphone"]?.value?.toString(),
        FatherName: this.valuesForm.controls["fatherName"]?.value?.toString(),
        MotherName: this.valuesForm.controls["motherName"]?.value?.toString(),
        DOB: this.valuesForm.controls["dob"]?.value?.toString(),
        Employment: this.valuesForm.controls["employment"]?.value?.toString(),
        AnnualIncome:
          this.valuesForm.controls["annualIncome"]?.value?.toString(),
        PermanentAddress:
          this.valuesForm.controls["PermanentAddress"]?.value?.toString(),
        CommunicationAddress:
          this.valuesForm.controls["communicationAddress"]?.value?.toString(),
        Photo: this.photo.url,
      },
    };

    this.customerService.saveCustomer(request).subscribe(
      (res: any) => {
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          this.dialogRef.close(res.message.guid);

        }
      },
      (error: any) => {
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
  changePassword() {
    // ;
    if (this.selectedCustomerId) {
      var values: any = {
        id: this.selectedCustomerId,
        password: this.valuesForm.controls.password.value ?? "",
      };

      this.customerService.updatePassword(values).subscribe((res) => {
        Swal.fire({
          icon: "success",
          title: "Successfully saved",
          showConfirmButton: true,
          confirmButtonColor: "#81C784",
        });
      });
    }
  }
  resetAll() {
    this.close = false;

    this.dialogRef?.close(this.close);

    this.closeChange.emit(this.close);
  }
  public uploadFile = (files: any, type: string) => {
    // ;
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append("file", fileToUpload, fileToUpload.name);
    this.fileService.UploadFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          var file = event.body;

          if (type == "photo") {
            this.photo = { fileName: file.fileName, url: file.url };
          }

          if (file.fileName == null || file.url == null) {
            this.loading = false;
            Swal.fire("Oops !!", "not uploaded.", "error");
          } else {
            // this.loading = false;
            // this.fileService
            // .AddDownload({
            //   blobUrl: file.url,
            //   entityGuid: this.assignment?.guid,
            //   entityName: 'Assignment',
            //   filename: file.fileName,
            // })
            // .subscribe((res: any) => {
            //   this.reload();
            // });
            // Swal.fire('file uploaded successfully.');
          }
        }
      },
      (error: any) => {
        Swal.fire(
          "Oops !!",
          "There is some problem with the file you are trying to upload.",
          "error"
        );
      },
      () => {
        // this.refreshAttachments();
      }
    );
  };
  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedCustomerId) {
          this.loading = true;
          this.customerService.deleteCustomer(this.selectedCustomerId).subscribe(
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

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Optional,
  Output,
} from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { PropertyService } from "../services/property.service";
import { SettingsService } from "../services/settings.service";
import { ServiceService } from "../services/service.service";
import Swal from "sweetalert2";
import { IPropertyDataRequest } from "../models/property.model";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-add-property",
  templateUrl: "./add-property.component.html",
  styleUrl: "./add-property.component.css",
})
export class AddPropertyComponent {
  @Input()
  selectedPropertyId!: string;
  @Input()
  action!: string;
  @Input()
  close!: any;
  @Output() closeChange = new EventEmitter<boolean>();
  loading = false;
  
  valuesForm = this.fb.group({
    propertyName: new FormControl("", [Validators.required]),
    propertyType: new FormControl("Commercial"),
    addressLine1: new FormControl("", [Validators.required]),
    addressLine2: new FormControl("", [Validators.required]),
    city: new FormControl("", [Validators.required]),
    state: new FormControl("", [Validators.required]),
    postalCode: new FormControl("", [Validators.required]),
    active: new FormControl(true),
    country: new FormControl("", [Validators.required]),
    price: new FormControl(0),
    bedrooms: new FormControl(0),
    bathrooms: new FormControl(0),
    squareFeet: new FormControl(0),
    description: new FormControl(""),
    listingDate: new FormControl(""),
  });
  states: any = [];
  countries: any = [];

  constructor(
    private fb: FormBuilder,
    private propertyService: PropertyService,
    private settingsService: SettingsService,
    public services: ServiceService,
    @Optional() private dialogRef: MatDialogRef<AddPropertyComponent>
  ) {}

  ngOnInit() {
    // this.loading=true
    this.settingsService.getCountries().subscribe((res: any) => {
      this.countries = res;

      if (!this.selectedPropertyId) return;
      this.propertyService
        .getPropertyDetails(this.selectedPropertyId)
        .subscribe((res: any) => {
          // this.loading = false;
          this.valuesForm.controls.propertyName.setValue(res.propertyName);
          this.valuesForm.controls.propertyType.setValue(res.propertyType);
          this.valuesForm.controls.addressLine1.setValue(res.addressLine1);
          this.valuesForm.controls.addressLine2.setValue(res.addressLine2);
          this.valuesForm.controls.city.setValue(res.city);
          this.valuesForm.controls.postalCode.setValue(res.postalCode);
          if (res.country) {
            this.valuesForm.controls.country.setValue(res.country?.id);
          } else {
            this.valuesForm.controls.country.setValue(
              this.countries[0].country
            );
          }
          let country = this.valuesForm.controls.country.value;
          if (country)
            this.settingsService
              .getStates(parseInt(country))
              .subscribe((states: any) => {
                this.states = states;
                this.valuesForm.controls.state.setValue(res.state?.id);
              });
             
          this.valuesForm.controls.price.setValue(res.price);
          this.valuesForm.controls.bedrooms.setValue(res.bedrooms);
          this.valuesForm.controls.bathrooms.setValue(res.bathrooms);
          this.valuesForm.controls.squareFeet.setValue(res.squareFeet);
          this.valuesForm.controls.description.setValue(res.description);
          this.valuesForm.controls.active.setValue(res.isActive);
          this.valuesForm.controls.listingDate.setValue(res.listingDate);
        });
    });
  }
  loadStates(event: any) {
    this.settingsService.getStates(event.target.value).subscribe((res: any) => {
      this.states = res;
      this.valuesForm.controls.state.setValue(this.states[0].id);
    });
  }

  save() {
    var request: IPropertyDataRequest = {
      guid: this.selectedPropertyId,
      addressLine2: this.valuesForm.controls.addressLine2.value ?? undefined,
      propertyName: this.valuesForm.controls.propertyName.value ?? undefined,
      propertyType: this.valuesForm.controls.propertyType.value ?? undefined,
      addressLine1: this.valuesForm.controls.addressLine1.value ?? undefined,
      city: this.valuesForm.controls.city.value ?? undefined,
      state: this.valuesForm.controls.state.value ?? undefined,
      postalCode: this.valuesForm.controls.postalCode.value ?? undefined,
      country: this.valuesForm.controls.country.value ?? undefined,
      price: this.valuesForm.controls.price.value ?? 0,
      bedrooms: this.valuesForm.controls.bedrooms.value ?? 0,
      bathrooms: this.valuesForm.controls.bathrooms.value ?? 0,
      squareFeet: this.valuesForm.controls.squareFeet.value ?? 0,
      description: this.valuesForm.controls.description.value ?? "",
      active: this.valuesForm.controls.active.value ?? false,
      listingDate: this.valuesForm.controls.listingDate.value ?? "",
    };
    // this.loading = true;
    this.propertyService.saveProperty(request).subscribe(
      (res: any) => {
        // this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
          });
          this.dialogRef.close(res.message.guid);
        }
      },
      (error: any) => {
        this.loading = false;

        if (error.error == "DUPLICATE_EMAIL") {
          Swal.fire({
            icon: "error",
            title: "Email Id already registered",
            showConfirmButton: true,
          });
        }
      }
    );
  }

  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedPropertyId) {
          this.loading = true;
          this.propertyService.deleteProperty(this.selectedPropertyId).subscribe(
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

  resetAll() {
    this.close = false;
    this.dialogRef?.close(this.close);
    this.closeChange.emit(this.close);
  }
}

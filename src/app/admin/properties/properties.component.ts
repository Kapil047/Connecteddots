import { Attribute, ChangeDetectorRef, Component, NgZone } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PropertyService } from "../../services/property.service";

import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CommonModule } from "@angular/common";

import Swal from "sweetalert2";
import { SettingsService } from "../../services/settings.service";

import { IPropertyDataRequest } from "../../models/property.model";
import { ServiceService } from "../../services/service.service";

@Component({
  selector: "app-properties",
  templateUrl: "./properties.component.html",
  styleUrl: "./properties.component.css",
})
export class PropertiesComponent {
  loading = false;
  action='';
  progress: any;
  showPropertyForm = true;
  properties: any = [];
  closeDialog:boolean = false;
  property: any;
  error: any;
  selectedPropertyId: any;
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
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private propertyService: PropertyService,
    private settingsService: SettingsService,
    public services: ServiceService,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.reload();
    this.getCountries();
  }

  getCountries() {
    this.settingsService.getCountries().subscribe((res: any) => {
      this.countries = res;
    });
  }
  loadStates(event: any) {
    this.settingsService
      .getStates(event.target.value)
      .subscribe((res: any) => {
        this.states = res;
      });
  }

  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.loading = true;
        this.propertyService.getProperties().subscribe((res: any) => {
          this.loading = false;
          this.properties = res;
          this.showPropertyForm = false;
        });
      } else if (this.action == "edit") {
        const id = param["id"];
        this.selectedPropertyId = id;
        this.showPropertyForm =true
      
      }
    });
  }

  add() {
    this.showPropertyForm = true;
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
    this.loading = true;
    this.propertyService.saveProperty(request).subscribe(
      (res: any) => {
        this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            
          });
          // this.router.navigateByUrl(`/customer/edit/${res.message.guid}`);
          this.router.navigateByUrl(`/properties/list`);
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
            
          });
        }
      }
    );
  }
  edit(section: string, id: any) {
    this.router.navigateByUrl(`/properties/edit/${id}`);
  }

  // delete(section: string, id: any) {
  //   Swal.fire({
  //     title: "Do you want to delete?",
  //     showCancelButton: true,
      
  //     confirmButtonText: "Yes, Delete",
  //   }).then((result) => {
  //     if (result.isConfirmed) {
  //       this.loading = true;
  //       this.propertyService.deleteProperty(id).subscribe((res) => {
  //         this.loading = false;
  //         Swal.fire({
  //           icon: "success",
  //           title: "Successfully deleted",
  //           showConfirmButton: true,
            
  //         });
  //         this.reload();
  //         this.router.navigateByUrl(`/properties/list`);
  //       });
  //     }
  //   });
  // }

  resetAll() {
    this.selectedPropertyId = undefined;
    this.showPropertyForm = false;
    this.router.navigateByUrl("/properties/list");
  }
  onCloseFromChild(closeValue: boolean) {
    this.zone.run(() => {
      this.showPropertyForm = closeValue;
      this.resetAll();
    });
  }
}

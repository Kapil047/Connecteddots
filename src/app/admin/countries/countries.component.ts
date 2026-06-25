import { Attribute, Component } from "@angular/core";

import { ActivatedRoute, Router } from "@angular/router";
import { PropertyService } from "../../services/property.service";
import { SettingsService } from "../../services/settings.service";
import { HttpEventType } from "@angular/common/http";
import { FileService } from "../../services/file.service";
import { CategoryService } from "../../services/category.service";
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CommonModule } from "@angular/common";
import Swal from "sweetalert2";
import { ServiceService } from "../../services/service.service";

import { MatDialog } from "@angular/material/dialog";
import { MethodType } from "../../models/auth.model";
import { ICourseDetails } from "../../models/course.model";
import { IPropertyDataRequest } from "../../models/property.model";
import { ISaveCountryRequest } from "../../models/settings.model";
import { StateComponent } from "../state/state.component";
import { ViewcitiesComponent } from "../../viewcities/viewcities.component";
import { CityComponent } from "../addcity/addcity.component";

@Component({
  selector: "app-countries",
  templateUrl: "./countries.component.html",
  styleUrl: "./countries.component.css",
})
export class CountriesComponent {
  loading = true;
  action = "";
  progress: any;
  showCountryForm = false;
  countries: any = [];
  country: any;
  error: any;
  selectedCountryId: any;
  states: any = [];
  cities: any = [];
  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    twoLetterIsoCode: new FormControl("", [Validators.required]),
    threeLetterIsoCode: new FormControl("", [Validators.required]),
    addressLine2: new FormControl("", [Validators.required]),
    city: new FormControl("", [Validators.required]),
    allowsBilling: new FormControl(true),
    published: new FormControl(true),
    allowShipping: new FormControl(true),
    numericIsoCode: new FormControl(0, [Validators.required]),
    displayOrder: new FormControl(0, [Validators.required]),
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private propertyService: PropertyService,
    private settingsService: SettingsService,
    private dialog: MatDialog,
    public services: ServiceService
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.loading = true;
        this.settingsService.getCountries().subscribe((res: any) => {
          this.loading = false;
          this.countries = res;
          this.showCountryForm = false;
        });
      } else if (this.action == "edit") {
        const id = param["id"];
        this.selectedCountryId = id;
        this.loading = true;
        this.settingsService.getCountryDetails(id).subscribe((res: any) => {
          this.country = res;
          this.states = res.states;
          this.loading = false;
          this.showCountryForm = true;
          this.valuesForm.controls.name.setValue(res.name);
          this.valuesForm.controls.twoLetterIsoCode.setValue(
            res.twoLetterIsoCode
          );
          this.valuesForm.controls.threeLetterIsoCode.setValue(
            res.threeLetterIsoCode
          );
          this.valuesForm.controls.addressLine2.setValue(res.addressLine2);
          this.valuesForm.controls.city.setValue(res.city);
          this.valuesForm.controls.allowsBilling.setValue(res.allowsBilling);
          this.valuesForm.controls.allowShipping.setValue(res.allowsShipping);
          this.valuesForm.controls.published.setValue(res.published);
          this.valuesForm.controls.numericIsoCode.setValue(res.numericIsoCode);
          this.valuesForm.controls.displayOrder.setValue(res.displayOrder);

          // this.settingsService.getStates(id).subscribe((res: any) => {
          //   this.states = res;
          // });
        });
      }
    });
  }

  add() {
    this.showCountryForm = true;
  }
  addState() {
    const dialog = this.dialog.open(StateComponent, {
      hasBackdrop: true,
      width: "600px",
      disableClose: true,
      data: { countryId: this.selectedCountryId },
    });
    dialog.afterClosed().subscribe((res) => {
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
  save() {
    var request: ISaveCountryRequest = {
      id: this.selectedCountryId,
      name: this.valuesForm.controls.name.value ?? undefined,
      twoLetterIsoCode:
        this.valuesForm.controls.twoLetterIsoCode.value ?? undefined,
      threeLetterIsoCode:
        this.valuesForm.controls.threeLetterIsoCode.value ?? undefined,
      allowsBilling: this.valuesForm.controls.allowsBilling.value ?? false,
      allowsShipping: this.valuesForm.controls.allowShipping.value ?? false,
      numericIsoCode: this.valuesForm.controls.numericIsoCode.value ?? 0,
      published: this.valuesForm.controls.published.value ?? false,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
    };
    this.loading = true;
    this.settingsService.saveCountry(request).subscribe(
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
          this.router.navigateByUrl(`/countries/list`);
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
  addCity(section: string, id: any) {
    if (section == "city") {
      const dialog = this.dialog.open(CityComponent, {
        hasBackdrop: true,
        width: "600px",
        disableClose: true,
        data:{ stateId: id, countryId: this.selectedCountryId} ,
      });
      dialog.afterClosed().subscribe((res) => {
        if (res) {
          Swal.fire({
            icon: "success",
            title: "Successfully saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          this.reload();
        }
      });
    } else {
      this.router.navigateByUrl(`/countries/edit/${id}`);
    }
  }
  edit(section: string, id: any) {
    if (section == "state") {
      const dialog = this.dialog.open(StateComponent, {
        hasBackdrop: true,
        width: "600px",
        disableClose: true,
        data: { cities: this.cities },
      });
      dialog.afterClosed().subscribe((res) => {
        if (res) {
          Swal.fire({
            icon: "success",
            title: "Successfully saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          this.reload();
        }
      });
    } else {
      this.router.navigateByUrl(`/countries/edit/${id}`);
    }
  }

  view(section: string, id: any) {
    console.log(this.states,"states",this.states.filter(
      (state: any) => {
        // console.log(id.toString(),state.id.toString())
        return state.id.toString() === id.toString()
      }
    ))
    this.cities = this.states.filter(
      (state: any) => state.id.toString() === id.toString()
    )[0].cities;
    // console.log(this.cities,'cities')
    if (section === "cities") {
      const dialog = this.dialog.open(ViewcitiesComponent, {
        hasBackdrop: true,
        width: "600px",
        disableClose: true,
        data: { cities: this.cities },
      });
    }
  }

  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedCountryId) {
          this.loading = true;
          this.settingsService.deleteCountry(this.selectedCountryId).subscribe(
            (res: any) => {
              Swal.fire({
                icon: "success",
                title: "Successfully deleted",
                showConfirmButton: true,
              });
              this.loading = false;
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
    this.selectedCountryId = undefined;
    this.showCountryForm = false;
    this.router.navigateByUrl("/countries/list");
  }
}

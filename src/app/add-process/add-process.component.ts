// import { Component, Inject } from "@angular/core";
// import { TracibilityService } from "../services/tracibility.service";
// import { firstValueFrom, map, Observable, startWith } from "rxjs";
// import {
//   MAT_DIALOG_DATA,
//   MatDialog,
//   MatDialogRef,
// } from "@angular/material/dialog";
// import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
// import { CustomerService } from "../services/customer.service";
// import { UserService } from "../services/user.service";
// import { ProductsService } from "../services/products.service";

// @Component({
//   selector: "app-add-process",
//   templateUrl: "./add-process.component.html",
//   styleUrl: "./add-process.component.css",
// })
// export class AddProcessComponent {
//   loading = true;
//   processes: any = [];
//   categories: any[] = [];
//   processData: any;

//   valuesForm: FormGroup = this.fb.group({
//     supplier: new FormControl(""),
//     name: new FormControl(""),
//     process: new FormControl(""),
//     type: new FormControl("manufacturer"),
//   });
//   constructor(
//     private tracibilityService: TracibilityService,
    
//     private productServices: ProductsService,
//     private fb: FormBuilder,
//     private dialog: MatDialog,
//     private userService:UserService ,
//     @Inject(MAT_DIALOG_DATA) public data: any,
//     private dialogref: MatDialogRef<AddProcessComponent>
//   ) {
//     this.processData = data.json;
//     this.GetCacategories()
//     console.log("data", this.data);
//   }
//   filteredOptions!: Observable<any[]>;
//   suppliers:any=[]
//   async ngOnInit() {
//     this.processes = await firstValueFrom(this.tracibilityService.getProcess());
//     console.log({ processes: this.processes });
//     this.suppliers = await firstValueFrom( this.userService.getSuppliers());
//     this.filteredOptions =
//       this.valuesForm.controls["supplier"].valueChanges.pipe(
//         startWith(""),
//         map((value: any) => this._filter(value))
//       );
//   }
//   private _filter(value: string): any {
//     if (value != null) {
//       const filterValue = value.toLowerCase();
//       return this.suppliers.filter((option: any) =>
//         option.firstName?.toLowerCase().includes(filterValue)||
//       option.lastName?.toLowerCase().includes(filterValue)
//     );
//     }
//   }
//   saveProcess() {
//     var values = {
//       supplier: this.valuesForm.controls["supplier"].value,
//       name: this.valuesForm.controls["name"].value,
//       process: this.valuesForm.controls["process"].value,
//       type: this.valuesForm.controls["type"].value,
//     };
//     this.dialogref.close(values);
//   }
//   validateSupplier()
//   {
    
//   }
//    GetCacategories() {
//     this.productServices.getProductCategories().subscribe((res: any) => {
//       this.loading = false;

//       this.categories = res;
//       console.log({ categories: this.categories });
//     });
// }
// }


import { Component, Inject } from "@angular/core";
import { TracibilityService } from "../services/tracibility.service";
import { firstValueFrom, map, Observable, startWith } from "rxjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { CustomerService } from "../services/customer.service";
import { UserService } from "../services/user.service";
import { ProductsService } from "../services/products.service";

@Component({
  selector: "app-add-process",
  templateUrl: "./add-process.component.html",
  styleUrl: "./add-process.component.css",
})
export class AddProcessComponent {
  loading = true;
  processes: any = [];
  categories: any[] = [];
  processData: any;

  valuesForm: FormGroup = this.fb.group({
    // Supplier Information
    supplierName: new FormControl("", [Validators.required]),
    supplierAddress: new FormControl("", [Validators.required]),
    location: new FormControl("", [Validators.required]),
    taxId: new FormControl(""),
    
    // Process Information
    process: new FormControl("", [Validators.required]),
    isSubcontractor: new FormControl(false),
    
    // Facility Information
    facilityName: new FormControl(""),
    facilityAddress: new FormControl(""),
    facilityLocation: new FormControl(""),
    
    // Type (hidden but needed for tree structure)
    type: new FormControl("manufacturer")
  });

  filteredSuppliers!: Observable<any[]>;
  suppliers: any[] = [];

  constructor(
    private tracibilityService: TracibilityService,
    private productServices: ProductsService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private userService: UserService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogref: MatDialogRef<AddProcessComponent>
  ) {
    this.processData = data.json;
    this.GetCategories();
    // console.log("data", this.data);
  }

  async ngOnInit() {
    this.processes = await firstValueFrom(this.tracibilityService.getProcess());
    this.suppliers = await firstValueFrom(this.userService.getSuppliers() as Observable<any[]>);
    
    // Setup supplier autocomplete
    this.filteredSuppliers = this.valuesForm.controls["supplierName"].valueChanges.pipe(
      startWith(""),
      map((value: any) => this._filterSuppliers(value))
    );

    // Handle subcontractor toggle
    this.valuesForm.get('isSubcontractor')?.valueChanges.subscribe(isSubcontractor => {
      if (isSubcontractor) {
        this.valuesForm.get('facilityName')?.clearValidators();
        this.valuesForm.get('facilityAddress')?.clearValidators();
        this.valuesForm.get('facilityLocation')?.clearValidators();
        this.valuesForm.patchValue({
          type: 'subcontractor'
        });
      } else {
        this.valuesForm.get('facilityName')?.setValidators([Validators.required]);
        this.valuesForm.get('facilityAddress')?.setValidators([Validators.required]);
        this.valuesForm.get('facilityLocation')?.setValidators([Validators.required]);
        this.valuesForm.patchValue({
          type: 'manufacturer'
        });
      }
      this.valuesForm.get('facilityName')?.updateValueAndValidity();
      this.valuesForm.get('facilityAddress')?.updateValueAndValidity();
      this.valuesForm.get('facilityLocation')?.updateValueAndValidity();
    });

    // console.log({ processes: this.processes });
  }

  private _filterSuppliers(value: string): any[] {
    if (!value) return this.suppliers;
    const filterValue = value.toLowerCase();
    return this.suppliers.filter((supplier: any) =>
      (supplier.companyName?.toLowerCase().includes(filterValue) ||
      supplier.firstName?.toLowerCase().includes(filterValue) ||
      supplier.lastName?.toLowerCase().includes(filterValue) ||
      `${supplier.firstName} ${supplier.lastName}`.toLowerCase().includes(filterValue))
    );
  }

  saveProcess() {
    if (this.valuesForm.valid) {
      const formValue = this.valuesForm.value;
      
      const processData = {
        name: formValue.supplierName,
        type: formValue.type,
        process: formValue.process,
        supplierName: formValue.supplierName,
        supplierAddress: formValue.supplierAddress,
        location: formValue.location,
        taxId: formValue.taxId,
        isSubcontractor: formValue.isSubcontractor,
        facilityName: formValue.facilityName,
        facilityAddress: formValue.facilityAddress,
        facilityLocation: formValue.facilityLocation,
        subContractor: formValue.isSubcontractor
      };

      this.dialogref.close(processData);
    }
  }

  validateSupplier() {
    // Additional supplier validation logic can go here
  }

  GetCategories() {
    this.productServices.getProductCategories().subscribe((res: any) => {
      this.loading = false;
      this.categories = res;
      // console.log({ categories: this.categories });
    });
  }
}
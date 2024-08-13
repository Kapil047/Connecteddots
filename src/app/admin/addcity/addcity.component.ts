// import { Component, OnInit, Inject } from "@angular/core";
// import { FormBuilder, FormControl, Validators, ReactiveFormsModule } from "@angular/forms";
// import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from "@angular/material/dialog";
// import { ICityRequest } from "../../models/settings.model";
// import { SettingsService } from "../../services/settings.service";
// import { CommonModule } from '@angular/common';
// import { MatButtonModule } from '@angular/material/button';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';

// export interface CityDialogData {
//   cityId: number;
//   id?: number;
// }

// @Component({
//   selector: 'app-addcity',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     MatDialogModule,
//     MatButtonModule,
//     MatFormFieldModule,
//     MatInputModule
//   ],
//   templateUrl: './addcity.component.html',
//   styleUrls: ['./addcity.component.css']
// })
// export class CityComponent implements OnInit {
//   valuesForm = this.fb.group({
//     name: new FormControl("", [Validators.required]),
//     abbreviation: new FormControl("", [Validators.required]),
//     displayOrder: new FormControl(0, [Validators.required]),
//     published: new FormControl(true, [Validators.required]),
//   });

//   constructor(
//     private fb: FormBuilder,
//     private services: SettingsService,
//     @Inject(MAT_DIALOG_DATA) public data: CityDialogData,
//     private dialogref: MatDialogRef<CityComponent>
//   ) {}

//   ngOnInit(): void {
//     if (this.data.id) {
//       this.services.getCityDetails(this.data.id).subscribe((res: any) => {
//         this.valuesForm.controls.abbreviation.setValue(res.abbreviation);
//         this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
//         this.valuesForm.controls.name.setValue(res.name);
//         this.valuesForm.controls.published.setValue(res.published);
//       });
//     }
//   }

//   save() {
//     let request: ICityRequest = {
//       id: this.data.id,
//       published: this.valuesForm.controls.published.value ?? false,
//       displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
//       name: this.valuesForm.controls.name.value ?? "",
//       stateId: this.data.cityId ?? 0,
//       countryId: this.data.cityId ?? 0,
//     };
//     this.services.saveCity(request).subscribe((res: any) => {
//       this.dialogref.close(true);
//     });
//   }
// }


import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormControl, Validators, ReactiveFormsModule } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from "@angular/material/dialog";
import { ICityRequest } from "../../models/settings.model";
import { SettingsService } from "../../services/settings.service";
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface CityDialogData {
  countryId: number;
  stateId?: number;
  id?: number;
}

@Component({
  selector: 'app-addcity',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './addcity.component.html',
  styleUrls: ['./addcity.component.css']
})
export class CityComponent implements OnInit {
  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    displayOrder: new FormControl(0, [Validators.required]),
    published: new FormControl(true, [Validators.required]),
  });

  constructor(
    private fb: FormBuilder,
    private services: SettingsService,
    @Inject(MAT_DIALOG_DATA) public data: CityDialogData,
    private dialogref: MatDialogRef<CityComponent>
  ) {}

  ngOnInit(): void {
    if (this.data.id) {
      this.services.getCityDetails(this.data.id).subscribe((res: any) => {
        this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
        this.valuesForm.controls.name.setValue(res.name);
        this.valuesForm.controls.published.setValue(res.published);
      });
    }
  }

  save() {
    if (this.valuesForm.invalid) {
      console.error("Form is invalid");
      return;
    }
    const request: ICityRequest = {
      id: this.data.id,
      published: this.valuesForm.controls.published.value ?? false,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
      name: this.valuesForm.controls.name.value ?? "",
      stateId: this.data.stateId ?? 0,
      countryId: this.data.countryId ?? 0,
    };

    this.services.saveCity(request).subscribe(
      (res: any) => {
        // console.log("City saved successfully", res);
        this.dialogref.close(true);
      },
      (error: any) => {
        console.error("Error saving city", error);
      }
    );
  }
}

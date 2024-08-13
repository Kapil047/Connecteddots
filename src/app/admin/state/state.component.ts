import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { IStateRequest } from "../../models/settings.model";
import { SettingsService } from "../../services/settings.service";
import Swal from "sweetalert2";
export interface StateDialogData {
  countryId: number;
  id?: number;
}

@Component({
  selector: 'app-state',
  templateUrl: './state.component.html',
  styleUrl: './state.component.css'
})
export class StateComponent {
  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    abbreviation: new FormControl("", [Validators.required]),
    displayOrder: new FormControl(0, [Validators.required]),
    published: new FormControl(true, [Validators.required]),
  });
  constructor(
    private fb: FormBuilder,
    private services: SettingsService,
    @Inject(MAT_DIALOG_DATA) public data: StateDialogData,
    private dialogref: MatDialogRef<StateComponent>
  ) {}

  ngOnInit(): void {
    if (this.data.id) {
      this.services.getStateDetails(this.data.id).subscribe((res: any) => {
        this.valuesForm.controls.abbreviation.setValue(res.abbreviation);
        this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
        this.valuesForm.controls.name.setValue(res.name);
        this.valuesForm.controls.published.setValue(res.published);
      });
    }
  }
  save() {
    let request: IStateRequest = {
      id: this.data.id,
      published: this.valuesForm.controls.published.value ?? false,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
      name: this.valuesForm.controls.name.value ?? "",
      abbreviation: this.valuesForm.controls.abbreviation.value ?? "",
      countryId: this.data.countryId ?? 0,
    };
    this.services.saveState(request).subscribe((res: any) => {
     
      this.dialogref.close(true);
    });
  }
}

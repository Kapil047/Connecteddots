import { Component, Inject } from "@angular/core";
import { TracibilityService } from "../services/tracibility.service";
import { firstValueFrom, map, Observable, startWith } from "rxjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { CustomerService } from "../services/customer.service";
import { UserService } from "../services/user.service";

@Component({
  selector: "app-add-process",
  templateUrl: "./add-process.component.html",
  styleUrl: "./add-process.component.css",
})
export class AddProcessComponent {
  processes: any = [];
  processData: any;

  valuesForm: FormGroup = this.fb.group({
    supplier: new FormControl(""),
    name: new FormControl(""),
    process: new FormControl(""),
    type: new FormControl("manufacturer"),
  });
  constructor(
    private tracibilityService: TracibilityService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private userService:UserService ,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogref: MatDialogRef<AddProcessComponent>
  ) {
    this.processData = data.json;
    console.log("data", this.data);
  }
  filteredOptions!: Observable<any[]>;
  suppliers:any=[]
  async ngOnInit() {
    this.processes = await firstValueFrom(this.tracibilityService.getProcess());
    this.suppliers = await firstValueFrom( this.userService.getSuppliers());
    this.filteredOptions =
      this.valuesForm.controls["supplier"].valueChanges.pipe(
        startWith(""),
        map((value: any) => this._filter(value))
      );
  }
  private _filter(value: string): any {
    if (value != null) {
      const filterValue = value.toLowerCase();
      return this.suppliers.filter((option: any) =>
        option.firstName?.toLowerCase().includes(filterValue)||
      option.lastName?.toLowerCase().includes(filterValue)
    );
    }
  }
  saveProcess() {
    var values = {
      supplier: this.valuesForm.controls["supplier"].value,
      name: this.valuesForm.controls["name"].value,
      process: this.valuesForm.controls["process"].value,
      type: this.valuesForm.controls["type"].value,
    };
    this.dialogref.close(values);
  }
  validateSupplier()
  {
    
  }
}

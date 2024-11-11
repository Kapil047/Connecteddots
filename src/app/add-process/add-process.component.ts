import { Component, Inject } from "@angular/core";
import { TracibilityService } from "../services/tracibility.service";
import { firstValueFrom } from "rxjs";
import { MAT_DIALOG_DATA, MatDialog } from "@angular/material/dialog";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-add-process",
  templateUrl: "./add-process.component.html",
  styleUrl: "./add-process.component.css",
})
export class AddProcessComponent {
  processes: any = [];
  processData:any
  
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
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.processData = data.json
    console.log("data", this.data);
  }
  async ngOnInit() {
    this.processes = await firstValueFrom(this.tracibilityService.getProcess());
  }
  saveProcess()
  {
    console.log(this.data.fullJson.find((x:any)=>x.id == this.processData.id))
  }
}

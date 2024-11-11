import { CommonModule } from "@angular/common";
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../../add-process/add-process.component";
import { TracibilityService } from "../../services/tracibility.service";
import { firstValueFrom } from "rxjs";

@Component({
  selector: "app-tree-node",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./treenode.component.html",
  styleUrl: "./treenode.component.css",
})
export class TreenodeComponent {
  @ViewChild("treeContainer", { static: true })
  private chartContainer!: ElementRef;
  @Input() data: any; // Input for hierarchical data

  private margin = { top: 20, right: 120, bottom: 20, left: 120 };
  private width = 960 - this.margin.right - this.margin.left;
  private height = 600 - this.margin.top - this.margin.bottom;
  private svg: any;
  private treeLayout: any;
  private root: any;
  processes: any = [];
  json:any
  constructor(private dialog: MatDialog) {}

  async ngOnInit() {
    this.json = this.data.json;
    console.log("json", this.data);
  }
  addProcess(data:any) {
    this.dialog.open(AddProcessComponent, {
      data: {json: data, fullJson:this.data},
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
  }
  addSupplier(data:any) {
    this.dialog.open(AddProcessComponent, {
      data: { json:data, fullJson:this.data },
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
  }
}

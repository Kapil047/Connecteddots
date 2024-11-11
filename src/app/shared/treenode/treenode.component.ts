import { CommonModule } from "@angular/common";
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../../add-process/add-process.component";
import { TracibilityService } from "../../services/tracibility.service";
import { firstValueFrom } from "rxjs";
import { FileUploaderComponent } from "../file-uploader/file-uploader.component";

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
  json: any;
  constructor(private dialog: MatDialog) {}

  async ngOnInit() {
    this.json = this.data.json;
  }
  addProcess(data: any) {
    const dialog = this.dialog.open(AddProcessComponent, {
      data: { json: data, fullJson: this.data },
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
    dialog.afterClosed().subscribe((response: any) => {
      if (response.type) {
        // let element = this.data.find((x: any) => x.id == data.id);
        let element = data;
        if (!element.components || element.components?.length == 0) {
          element.components = [];
        }
        element.components.push({
          name: response.name,
          type: response.type,
          process: response.process,
          id: Number(data.id) + "-" + element.components.length + 1,
        });
      }
    });
  }
  upload(data: any) {
    //open the upload dialog
    const dialog = this.dialog.open(FileUploaderComponent, {
      data: { json: data, fullJson: this.data },
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
    dialog.afterClosed().subscribe((response: any) => {
      console.log(response);
      if (response.type) {
      }
    })
  }
}

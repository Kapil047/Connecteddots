import { CommonModule } from "@angular/common";
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../../add-process/add-process.component";
import { TracibilityService } from "../../services/tracibility.service";
import { firstValueFrom } from "rxjs";
import { FileUploaderComponent } from "../file-uploader/file-uploader.component";
import Swal from "sweetalert2";

@Component({
  selector: "app-tree-node",
  templateUrl: "./treenode.component.html",
  styleUrl: "./treenode.component.css",
})
export class TreenodeComponent {
  @Input() data: any;
  @Input() orderItemGuid: string = '';

  processes: any = [];
  json: any;
  isSaving: boolean = false;
i: number|undefined;
  
  constructor(
    private dialog: MatDialog, 
    private tracibilityService: TracibilityService
  ) {}

  async ngOnInit() {
    this.json = this.data;
  }

  async saveNode(node: any) {
    if (!this.orderItemGuid) {
      Swal.fire('Error', 'Order Item GUID is missing!', 'error');
      return;
    }

    this.isSaving = true;

    try {
      const nodeData = {
        guid: node.guid || this.tracibilityService.generateGuid(),
        parentNodeId: node.parentNodeId || null,
        orderItemGuid: this.orderItemGuid,
        name: node.name,
        type: node.type,
        process: node.process || '',
        supplierId: node.supplierId,
        subContractor: node.subContractor || false,
        displayOrder: node.displayOrder || 0
      };
      
      const response = await firstValueFrom(
        this.tracibilityService.saveTraceabilityNode(nodeData)
      );
      
      node.guid = response.guid;
      node.id = response.id;
      node.saved = true;
      
      Swal.fire({
        icon: 'success',
        title: 'Saved!',
        text: `"${node.name}" saved successfully`,
        timer: 1500,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire('Error', 'Failed to save node', 'error');
    } finally {
      this.isSaving = false;
    }
  }

  async saveAllNodes() {
    if (!this.data || this.data.length === 0) {
      Swal.fire('Warning', 'No nodes to save', 'warning');
      return;
    }

    if (!this.orderItemGuid) {
      Swal.fire('Error', 'Order Item GUID is missing!', 'error');
      return;
    }

    this.isSaving = true;
    let savedCount = 0;

    try {
      for (const node of this.data) {
        await this.saveNodeRecursive(node);
        savedCount++;
      }
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: `Saved ${savedCount} ${savedCount === 1 ? 'node' : 'nodes'} successfully`,
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire('Error', 'Failed to save some nodes', 'error');
    } finally {
      this.isSaving = false;
    }
  }

  private async saveNodeRecursive(node: any) {
    if (!node.saved) {
      await this.saveNode(node);
    }
    
    if (node.components && node.components.length > 0) {
      for (const child of node.components) {
        child.parentNodeId = node.guid;
        await this.saveNodeRecursive(child);
      }
    }
  }

  addProcess(data: any) {
    const dialog = this.dialog.open(AddProcessComponent, {
      data: { json: data, fullJson: this.data },
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
    dialog.afterClosed().subscribe((response: any) => {
      if (response && response.type) {
        let element = data;
        if (!element.components || element.components?.length == 0) {
          element.components = [];
        }
        element.components.push({
          name: response.name,
          type: response.type,
          process: response.process,
          id: Number(data.id) + "-" + (element.components.length + 1),
          guid: this.tracibilityService.generateGuid(),
          subContractor: response.subContractor || false,
          supplierId: response.supplierId || null,
          components: [],
          files: [],
          saved: false
        });
        Swal.fire({
          icon: 'success',
          title: 'Added!',
          text: `${response.name} added as ${response.type}`,
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }

  upload(data: any) {
    const dialog = this.dialog.open(FileUploaderComponent, {
      data: { json: data, fullJson: this.data },
      hasBackdrop: true,
      width: "600px",
      maxHeight: "60vh",
    });
    dialog.afterClosed().subscribe((response: any) => {
      if (response && response.length > 0) {
        if (!data.files || data.files?.length == 0) {
          data.files = [];
        }
        data.files.push(...response);
        Swal.fire({
          icon: 'success',
          title: 'Uploaded!',
          text: `${response.length} file(s) uploaded`,
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }

  removeFile(data: any, file: any) {
    Swal.fire({
      title: 'Remove file?',
      text: `Remove "${file.fileName}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, remove'
    }).then((result) => {
      if (result.isConfirmed) {
        data.files = data.files.filter((f: any) => f !== file);
        Swal.fire('Removed!', 'File removed', 'success');
      }
    });
  }

  async deleteNode(node: any, parent: any = null, index: number = -1) {
    const result = await Swal.fire({
      title: 'Delete Node?',
      text: `Delete "${node.name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete'
    });
    
    if (!result.isConfirmed) return;
    
    try {
      if (node.guid) {
        await firstValueFrom(this.tracibilityService.deleteTraceabilityNode(node.guid));
      }
      
      if (parent && index !== -1) {
        parent.components.splice(index, 1);
      } else {
        const rootIndex = this.data.findIndex((n: any) => n.guid === node.guid);
        if (rootIndex !== -1) {
          this.data.splice(rootIndex, 1);
        }
      }
      
      Swal.fire('Deleted!', `"${node.name}" deleted`, 'success');
    } catch (error) {
      Swal.fire('Error', 'Failed to delete', 'error');
    }
  }

  async deleteAllNodes() {
    const result = await Swal.fire({
      title: 'Delete All?',
      text: 'This cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete all'
    });
    
    if (!result.isConfirmed) return;
    
    try {
      for (const node of this.data) {
        await this.deleteNodeRecursive(node);
      }
      this.data.length = 0;
      Swal.fire('Deleted!', 'All nodes deleted', 'success');
    } catch (error) {
      Swal.fire('Error', 'Failed to delete', 'error');
    }
  }

  private async deleteNodeRecursive(node: any) {
    if (node.components && node.components.length > 0) {
      for (const child of node.components) {
        await this.deleteNodeRecursive(child);
      }
    }
    if (node.guid) {
      await firstValueFrom(this.tracibilityService.deleteTraceabilityNode(node.guid));
    }
  }
}
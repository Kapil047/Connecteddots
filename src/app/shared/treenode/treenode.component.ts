import { CommonModule } from "@angular/common";
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../../add-process/add-process.component";
import { TracibilityService } from "../../services/tracibility.service";
import { firstValueFrom } from "rxjs";
import { FileUploaderComponent } from "../file-uploader/file-uploader.component";

@Component({
  selector: "app-tree-node",
  templateUrl: "./treenode.component.html",
  styleUrl: "./treenode.component.css",
})
export class TreenodeComponent {
  @Input() data: any; // Input for hierarchical data
  @Input() orderItemGuid: string = ''; // Add this input for orderItemGuid

  processes: any = [];
  json: any;
  isSaving: boolean = false;
  
  constructor(
    private dialog: MatDialog, 
    private tracibilityService: TracibilityService
  ) {}

  async ngOnInit() {
    this.json = this.data;
    console.log({ nodeData: this.data });
  }

  // Save a single node
  async saveNode(node: any) {
    if (!this.orderItemGuid) {
      alert('Order Item GUID is missing! Cannot save node.');
      return;
    }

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
      
      console.log('Saving node:', nodeData);
      
      const response = await firstValueFrom(
        this.tracibilityService.saveTraceabilityNode(nodeData)
      );
      
      console.log('Node saved response:', response);
      
      // Update node with response data
      node.guid = response.guid;
      node.id = response.id;
      node.saved = true;
      
      alert(`Node "${node.name}" saved successfully!`);
    } catch (error) {
      console.error('Error saving node:', error);
      alert('Error saving node. Check console for details.');
    }
  }

  // Save entire tree recursively
  async saveAllNodes() {
    if (!this.data || this.data.length === 0) {
      alert('No nodes to save');
      return;
    }

    if (!this.orderItemGuid) {
      alert('Order Item GUID is missing! Cannot save nodes.');
      return;
    }

    this.isSaving = true;
    let savedCount = 0;
    let totalNodes = this.countTotalNodes(this.data);

    try {
      for (const node of this.data) {
        await this.saveNodeRecursive(node);
        savedCount++;
      }
      alert(`Successfully saved ${savedCount} nodes!`);
    } catch (error) {
      console.error('Error saving tree:', error);
      alert('Error saving some nodes. Check console for details.');
    } finally {
      this.isSaving = false;
    }
  }

  // Recursive save helper
  private async saveNodeRecursive(node: any) {
    await this.saveNode(node);
    
    if (node.components && node.components.length > 0) {
      for (const child of node.components) {
        child.parentNodeId = node.guid;
        await this.saveNodeRecursive(child);
      }
    }
  }

  // Count total nodes in tree
  private countTotalNodes(nodes: any[]): number {
    let count = nodes.length;
    for (const node of nodes) {
      if (node.components && node.components.length > 0) {
        count += this.countTotalNodes(node.components);
      }
    }
    return count;
  }

  // Add process/subcontractor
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
      }
    });
  }

  // Upload files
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
      }
    });
  }

  // Remove file
  removeFile(data: any, file: File) {
    data.files = data.files.filter((f: any) => f !== file);
  }
  // Delete a single node
async deleteNode(node: any, parent: any = null, index: number = -1) {
  const confirmed = confirm(`Are you sure you want to delete "${node.name}"?`);
  
  if (!confirmed) return;
  
  try {
    // Agar node already database mein save hai (guid hai)
    if (node.guid) {
      // Backend se delete karo
      await firstValueFrom(this.tracibilityService.deleteTraceabilityNode(node.guid));
      console.log('Node deleted from backend:', node.guid);
    }
    
    // Frontend tree se remove karo
    if (parent && index !== -1) {
      // Parent ke components se remove
      parent.components.splice(index, 1);
    } else {
      // Root level se remove (data array mein)
      const rootIndex = this.data.findIndex((n: any) => n.guid === node.guid);
      if (rootIndex !== -1) {
        this.data.splice(rootIndex, 1);
      }
    }
    
    alert(`Node "${node.name}" deleted successfully!`);
    
  } catch (error) {
    console.error('Error deleting node:', error);
    alert('Error deleting node. Check console for details.');
  }
}

// Delete entire tree
async deleteAllNodes() {
  const confirmed = confirm('Are you sure you want to delete ALL nodes? This cannot be undone!');
  
  if (!confirmed) return;
  
  try {
    // Sabhi nodes ko backend se delete karo
    for (const node of this.data) {
      await this.deleteNodeRecursive(node);
    }
    
    // Frontend tree clear karo
    this.data.length = 0;
    
    alert('All nodes deleted successfully!');
    
  } catch (error) {
    console.error('Error deleting all nodes:', error);
    alert('Error deleting nodes. Check console for details.');
  }
}

// Recursive delete helper
private async deleteNodeRecursive(node: any) {
  // Pehle children delete karo
  if (node.components && node.components.length > 0) {
    for (const child of node.components) {
      await this.deleteNodeRecursive(child);
    }
  }
  
  // Phir current node delete karo
  if (node.guid) {
    await firstValueFrom(this.tracibilityService.deleteTraceabilityNode(node.guid));
  }
}
}
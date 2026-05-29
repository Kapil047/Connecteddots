import { Injectable } from "@angular/core";
import { ServiceService } from "./service.service";
import { HttpClient } from "@angular/common/http";
import { Observable, firstValueFrom } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class TracibilityService {
  // ✅ Fixed URL - note the spelling "Tracbiltynode"
  baseUrl = `${this.services.APIUrl}/api/Tracbiltynode`;

  constructor(private services: ServiceService, private http: HttpClient) {}

  // ✅ Fixed getProcess - calls the Process API
  getProcess(): Observable<any[]> {
    return this.http.get<any[]>(`${this.services.APIUrl}/Process`);
  }

  // Single node save
  saveTraceabilityNode(nodeData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/node`, nodeData, this.services.headers);
  }

  // Multiple nodes save
  saveNodesBatch(nodes: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/nodes/batch`, nodes, this.services.headers);
  }

  // File save
  saveTraceabilityFile(fileData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/file`, fileData, this.services.headers);
  }

  // Get nodes by order item
  getNodesByOrderItem(orderItemGuid: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/orderitem/${orderItemGuid}`);
  }

  // Get tree structure
  getTree(orderItemGuid: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/tree/${orderItemGuid}`);
  }

  // Convert frontend node to API format
  convertToApiFormat(node: any): any {
    return {
      guid: node.guid || this.generateGuid(),
      parentNodeId: node.parentNodeId || null,
      orderItemGuid: node.orderItemGuid,
      name: node.name,
      type: node.type,
      process: node.process || '',
      supplierId: node.supplierId,
      subContractor: node.subContractor || false,
      displayOrder: node.displayOrder || 0
    };
  }

  // Sequential tree save
  async saveTreeSequentially(nodes: any[], parentNodeId: string): Promise<any[]> {
    const savedNodes = [];
    
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.parentNodeId = parentNodeId;
      const savedNode = await this.saveNodeRecursive(node);
      savedNodes.push(savedNode);
    }
    
    return savedNodes;
  }

  // Recursive save - Fixed with firstValueFrom
  private async saveNodeRecursive(node: any): Promise<any> {
    try {
      const nodeData = this.convertToApiFormat(node);
      // ✅ Use firstValueFrom instead of toPromise()
      const response = await firstValueFrom(this.saveTraceabilityNode(nodeData));
      
      node.guid = response.guid;
      node.id = response.id;
      
      if (node.components && node.components.length > 0) {
        for (const child of node.components) {
          child.parentNodeId = node.guid;
          await this.saveNodeRecursive(child);
        }
      }
      
      return response;
    } catch (error) {
      console.error('Error saving node recursively:', error);
      throw error;
    }
  }

  // Generate GUID
  generateGuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
  deleteTraceabilityNode(guid: string): Observable<any> {
  return this.http.delete(`${this.baseUrl}/node/${guid}`, this.services.headers);
}
}
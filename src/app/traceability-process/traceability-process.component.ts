import { Component, Inject, Input, OnInit } from "@angular/core";
import { UserService } from "../services/user.service";
import { firstValueFrom, Observable } from "rxjs";
import { map, startWith } from "rxjs/operators";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../add-process/add-process.component";
import { OrderService } from "../services/order.service";
import { ProductsService } from "../services/products.service";
import { TracibilityService } from "../services/tracibility.service";
import Swal from "sweetalert2";

@Component({
  selector: "app-traceability-process",
  templateUrl: "./traceability-process.component.html",
  styleUrl: "./traceability-process.component.css",
})
export class TraceabilityProcessComponent implements OnInit {
  loading = true;
  @Input() orderId!: string;
  @Input() orderItemGuid!: string;
  @Input() orderItemName!: string;
  selectedType = "manufacturer";
  users: any[] = [];
  categories: any[] = [];
  filteredUsers!: Observable<any[]>;
  showDropdown = false;
  orderDetails: any = [];
  
  valuesForm: FormGroup = this.fb.group({
    subcontractor: new FormControl(false),
    supplier: new FormControl(""),
  });

  json: any = { product: "ProductName", suppliers: [] };

  constructor(
    private userService: UserService,
    private productServices: ProductsService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private orderService: OrderService,
    private tracibilityService: TracibilityService
  ) {}

  async ngOnInit() {
    this.loading = true;
    
    let orderDetails: any = await firstValueFrom(
      this.orderService.details(this.orderId)
    );
    
    if (this.orderItemGuid && this.orderItemGuid !== '00000000-0000-0000-0000-000000000000') {
      this.orderDetails = orderDetails?.orderItems?.find(
        (item: any) => item.orderItemGuid === this.orderItemGuid
      );
    } else {
      this.orderDetails = orderDetails?.orderItems?.[0];
      if (this.orderDetails) {
        this.orderItemGuid = this.orderDetails.orderItemGuid;
      }
    }
    
    await this.loadExistingTree();
    
    this.loadUsers();
    this.filteredUsers = this.valuesForm.get("supplier")!.valueChanges.pipe(
      startWith(""),
      map((searchTerm) => {
        if (!searchTerm) return this.users.slice();
        return this.filterItems(searchTerm);
      })
    );
    
    this.loading = false;
  }

  async loadExistingTree() {
    if (!this.orderItemGuid || this.orderItemGuid === '00000000-0000-0000-0000-000000000000') {
      return;
    }
    
    try {
      const response: any = await firstValueFrom(
        this.tracibilityService.getTree(this.orderItemGuid)
      );
      
      if (response?.success && response.tree && response.tree.length > 0) {
        this.json.suppliers = this.convertBackendTreeToFrontend(response.tree);
      } else {
        this.json.suppliers = [];
      }
    } catch (error) {
      console.error('Error loading existing tree:', error);
      this.json.suppliers = [];
    }
  }

  convertBackendTreeToFrontend(backendNodes: any[], startId: number = 1): any[] {
    if (!backendNodes || backendNodes.length === 0) return [];
    
    return backendNodes.map((node, index) => {
      return {
        id: startId + index,
        guid: node.guid,
        name: node.name,
        type: node.type,
        process: node.process || '',
        supplierId: node.supplierId,
        subContractor: node.subContractor || false,
        orderItemGuid: node.orderItemGuid,
        components: node.components ? this.convertBackendTreeToFrontend(node.components, (startId + index) * 10) : [],
        files: node.files || [],
        saved: true
      };
    });
  }

  filterItems(searchTerm: any): any[] {
    let term = '';
    if (typeof searchTerm === 'string') {
      term = searchTerm.toLowerCase();
    } else if (searchTerm && typeof searchTerm === 'object') {
      term = (searchTerm.firstName || searchTerm.name || '').toLowerCase();
    }
    
    if (!term) return this.users.slice();
    
    return this.users.filter(
      (user) =>
        (user.firstName?.toLowerCase().includes(term) ||
        user.lastName?.toLowerCase().includes(term))
    );
  }

  loadUsers(): void {
    this.userService.getSuppliers().subscribe(
      (data: any) => {
        this.users = data;
      },
      (error: any) => {
        console.error("Error fetching users", error);
      }
    );
  }

  displaySupplier(user: any): string {
    if (!user) return '';
    if (typeof user === 'string') return user;
    return `${user.firstName || ''} ${user.lastName || ''}`.trim();
  }

  add() {
    if (!this.orderItemGuid || this.orderItemGuid === '00000000-0000-0000-0000-000000000000') {
      Swal.fire('Error', 'No valid order item selected!', 'error');
      return;
    }
    
    const selectedSupplier = this.valuesForm.get("supplier")!.value;
    const isSubcontractor = this.valuesForm.get("subcontractor")!.value;

    if (selectedSupplier && typeof selectedSupplier === 'object') {
      const supplierId = selectedSupplier.guid;
      let count = this.json.suppliers.length;
      
      const newNode = {
        id: count + 1,
        guid: this.tracibilityService.generateGuid(),
        name: this.displaySupplier(selectedSupplier),
        supplierId: supplierId,
        type: this.selectedType,
        subContractor: isSubcontractor,
        orderItemGuid: this.orderItemGuid,
        process: '',
        components: [],
        files: [],
        saved: false
      };
      
      this.json.suppliers.push(newNode);
      Swal.fire({
        icon: 'success',
        title: 'Added!',
        text: `${newNode.name} added to supply chain`,
        timer: 1500,
        showConfirmButton: false
      });
      this.resetAll();
    } else {
      Swal.fire('Error', 'Please select a valid supplier!', 'error');
    }
  }
  
  resetAll() {
    this.valuesForm.reset({
      subcontractor: false,
      supplier: ""
    });
    this.selectedType = "manufacturer";
  }
}
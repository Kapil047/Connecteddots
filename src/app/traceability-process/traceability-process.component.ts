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
    console.log('Received orderItemGuid:', this.orderItemGuid);
    
    // Load order details
    let orderDetails: any = await firstValueFrom(
      this.orderService.details(this.orderId)
    );
    console.log('Order details loaded:', orderDetails);
    
    // Find the specific order item using GUID
    if (this.orderItemGuid && this.orderItemGuid !== '00000000-0000-0000-0000-000000000000') {
      this.orderDetails = orderDetails?.orderItems?.find(
        (item: any) => item.orderItemGuid === this.orderItemGuid
      );
      console.log('Found order item:', this.orderDetails);
    } else {
      // If no GUID, take first order item
      this.orderDetails = orderDetails?.orderItems?.[0];
      if (this.orderDetails) {
        this.orderItemGuid = this.orderDetails.orderItemGuid;
        console.log('Using first order item GUID:', this.orderItemGuid);
      }
    }
    
    // Load existing traceability tree from backend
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

  // ✅ Load existing tree from backend
  async loadExistingTree() {
    if (!this.orderItemGuid || this.orderItemGuid === '00000000-0000-0000-0000-000000000000') {
      console.log('No valid orderItemGuid, skipping tree load');
      return;
    }
    
    try {
      console.log('Loading tree for orderItemGuid:', this.orderItemGuid);
      const response: any = await firstValueFrom(
        this.tracibilityService.getTree(this.orderItemGuid)
      );
      
      console.log('Tree response from backend:', response);
      
      if (response?.success && response.tree && response.tree.length > 0) {
        // Convert backend tree format to frontend format
        this.json.suppliers = this.convertBackendTreeToFrontend(response.tree);
        console.log('Loaded tree data:', this.json.suppliers);
      } else {
        console.log('No existing tree found, starting fresh');
        this.json.suppliers = [];
      }
    } catch (error) {
      console.error('Error loading existing tree:', error);
      this.json.suppliers = [];
    }
  }

  // ✅ Convert backend tree structure to frontend format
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
        console.log('Suppliers loaded:', this.users.length);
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
    // CHECK: Validate orderItemGuid first
    if (!this.orderItemGuid || this.orderItemGuid === '00000000-0000-0000-0000-000000000000') {
      alert('ERROR: No valid order item selected! Please go back and select a product first.');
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
      console.log("Added new node:", newNode);
      console.log("Current tree:", this.json);
      this.resetAll();
    } else {
      alert("Please select a valid supplier from the list!");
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
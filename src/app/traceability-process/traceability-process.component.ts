import { Component, Inject, Input, OnInit } from "@angular/core";
import { UserService } from "../services/user.service";
import { firstValueFrom, Observable } from "rxjs";
import { map, startWith } from "rxjs/operators";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { AddProcessComponent } from "../add-process/add-process.component";
import { OrderService } from "../services/order.service";
import { ProductsService } from "../services/products.service";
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
  valuesForm: FormGroup = this.fb.group({
    subcontractor: new FormControl("no"),
    supplier: new FormControl(""),
  });

  constructor(
    private userService: UserService,

    private productServices: ProductsService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private orderService: OrderService
  ) {}

  reload() {
    this.productServices.getProductCategories().subscribe((res: any) => {
      this.loading = false;

      this.categories = res;
      console.log({ categories: this.categories });
    });
  }
  orderDetails: any = [];
  async ngOnInit() {
    let orderDetails: any = await firstValueFrom(
      this.orderService.details(this.orderId)
    );

    this.orderDetails = orderDetails.orderItems.find(
      (item: any) => item.orderItemGuid)
       this.orderDetails = orderDetails.orderItems.find(
      (item: any) => item.orderItemName
    );
    this.loadUsers();
    this.filteredUsers = this.valuesForm.get("supplier")!.valueChanges.pipe(
      startWith(""),
      map((searchTerm) =>
        searchTerm ? this.filterItems(searchTerm) : this.users.slice()
      )
    );
  }

  filterItems(searchTerm: any): any[] {
    const term = searchTerm;
    return this.users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(term) ||
        user.lastName.toLowerCase().includes(term)
    );
  }

  hideDropdown(): void {
    setTimeout(() => {
      this.showDropdown = false;
    }, 200); // Delay to ensure clicks register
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
    return user ? `${user.firstName} ${user.lastName}` : "";
  }
  json: any = { product: "ProductName", suppliers: [] };

  // json: any = {
  //   product: "Tshirt",

  //   suppliers: [
  //     {
  //       name: "Supplier 1",
  //       type: "Manufacturer",
  //       id: "1-1",
  //       components: [
  //         {
  //           name: "Dying",
  //           type: "Supplier",
  //           process: "Dying",
  //           id: "1-1-1",
  //         },
  //         {
  //           name: "Fabric",
  //           type: "Supplier",
  //           process: "Fabric Supply",
  //           id: "1-1-2",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Supplier 2",
  //       type: "Manufacturer",
  //       id: "1-2",
  //       components: [
  //         {
  //           name: "Buttons",
  //           type: "Supplier",
  //           process: "Button Supply",
  //           id: "1-2-1",
  //         },
  //         {
  //           name: "Trader Supplier",
  //           type: "Trader",
  //           id: "1-2-2",
  //           components: [
  //             {
  //               name: "Supplier 3",
  //               type: "Manufacturer",
  //               id: "1-2-2-1",
  //               components: [
  //                 {
  //                   name: "Dying",
  //                   type: "Supplier",
  //                   process: "Dying",
  //                   id: "1-2-2-1-1",
  //                 },
  //                 {
  //                   name: "Fabric",
  //                   type: "Supplier",
  //                   process: "Fabric Supply",
  //                   id: "1-2-2-1-2",
  //                 },
  //               ],
  //             },
  //             {
  //               name: "Sub Contractor 1",
  //               type: "Supplier Manufacturer",
  //               id: "1-2-2-2",
  //               components: [
  //                 {
  //                   name: "Collars",
  //                   type: "Supplier",
  //                   process: "Collar Supply",
  //                   id: "1-2-2-2-1",
  //                 },
  //               ],
  //             },
  //           ],
  //         },
  //       ],
  //     },
  //     {
  //       name: "Supplier 3",
  //       type: "Manufacturer",
  //       id: "1-3",
  //       components: [
  //         {
  //           name: "Sub Contractor 2",
  //           type: "Supplier Manufacturer",
  //           process: "Zipper",
  //           id: "1-3-1",
  //         },
  //       ],
  //     },
  //   ],
  // };

  add() {
    const selectedSupplier = this.valuesForm.get("supplier")!.value;

    // If supplier is found, proceed to add the supplier to the JSON object
    if (selectedSupplier) {
      const supplierId = selectedSupplier.guid; // Assuming each user has an 'guid' field

      // Clone the JSON object (to avoid direct mutation)
      const updatedJson = { ...this.json };

      // Push the supplier details to the suppliers array
      let count = this.json.suppliers.length;
      updatedJson.suppliers.push({
        id: count + 1,
        name: this.displaySupplier(selectedSupplier),
        supplierId: supplierId,
        type: this.selectedType,
        subContractor:
          this.valuesForm.controls["subcontractor"].value == "no"
            ? false
            : true,
      });

      // Update the main JSON object
      this.json = updatedJson;
      console.log("json", this.json);
      this.resetAll();
    } else {
      alert("Supplier not found!");
      // Handle case where the supplier was not found, e.g., show an error message
    }
  }
  displayJson() {
    return JSON.stringify(this.json);
  }
  resetAll() {
    this.valuesForm.reset();
    this.selectedType = "manufacturer";
  }
}

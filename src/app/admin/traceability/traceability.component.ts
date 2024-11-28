import { Component } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import Swal from "sweetalert2";
import { ServiceService } from "../../services/service.service";
import { SettingsService } from "../../services/settings.service";
import { OrderService } from "../../services/order.service";
import { firstValueFrom } from "rxjs";

@Component({
  selector: "app-traceability",
  templateUrl: "./traceability.component.html",
  styleUrl: "./traceability.component.css",
})
export class TraceabilityComponent {
  selectedFile: any;
  showNewSupplierForm: any;
  isCreatingNewSupplier: any;
  newSupplier: any;
  showForm = true;
  errors: string[] = [];
  selectedId = undefined;
  manufacturingProcesses: any[] = [];
  valuesForm = this.fb.group({
    processType: new FormControl("search Process"),
    productNotApplicable: new FormControl("", Validators.required),
    supplierName: new FormControl("", Validators.required),
    searchSupplier: new FormControl("", Validators.required),
    subcontractors: new FormControl(""),
    // processType: new FormControl(true, Validators.required),
    processSupplier: new FormControl("", Validators.required),
    facilityName: new FormControl(""),
    facilityAddress: new FormControl(),
  });
  loading = false;
  selectedType: any;
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public services: ServiceService,
    private router: Router,
    private settingsService: SettingsService,
    private orderService:OrderService
  ) {}

  addNewFacility() {
    throw new Error("Method not implemented.");
  }

  createNewSupplier(_t110: number) {
    throw new Error("Method not implemented.");
  }

  onUpload() {
    throw new Error("Method not implemented.");
  }

  onFileSelected($event: Event) {
    throw new Error("Method not implemented.");
  }

  products = [
    {
      id: 1,
      brandPoNo: "12345",
      product: "shirt",
      internalReferenceNo: "78910",
      rpmoNo: "56789",
      fabric: "cotton",
      color: "red",
      qty: 100,
      supplier: "abc textiles",
    },
    {
      id: 2,
      brandPoNo: "12345",
      product: "shirt",
      internalReferenceNo: "78910",
      rpmoNo: "56789",
      fabric: "cotton",
      color: "red",
      qty: 100,
      supplier: "abc textiles",
    },
  ];

  ngOnInit(): void {
    this.reload();
  }

  save() {
    // todo
  }

  orderId!:string
  orderItemGuid!:string
  reload() {
    this.route.params.subscribe(async (param) => {
      let orderId = param["orderId"];
      let orderItemGuid = param["orderItemGuid"];
      this.orderId = orderId;
      this.orderItemGuid = orderItemGuid;
        // this.productServices.getProducts().subscribe((res: any) => {
        //   this.loading = false;
        //   this.products = res;
        // });
    })

    // todo
  }

  edit(id: any) {
    this.router.navigateByUrl(`/traceability/edit/${id}`);
  }

  selectType(type: string): void {
    this.selectedType = type;
  }

  removeProcess(index: number): void {
    this.manufacturingProcesses.splice(index, 1);
  }

  onProcessTypeChange(event: any, index: number) {
    const process = this.manufacturingProcesses[index];
    process.showSupplierSearch = !!event.target.value;
  }

  onSupplierSearch(event: any, index: number) {
    const process = this.manufacturingProcesses[index];
    if (event.target.value) {
      process.supplierDetails = "Details of the supplier";
    } else {
      process.supplierDetails = null;
    }
  }

  addProcess(): void {
    this.manufacturingProcesses.push({
      processType: "",
      processSupplier: "",
      evidence: "",
    });
  }

  toggleNewSupplierForm(index: number): void {
    const process = this.manufacturingProcesses[index];
    process.showNewSupplierForm = !process.showNewSupplierForm;
  }

  addNewSupplier(index: number): void {
    const process = this.manufacturingProcesses[index];
    const facilityName = this.valuesForm.get("facilityName")?.value;
    const facilityAddress = this.valuesForm.get("facilityAddress")?.value;

    if (facilityName && facilityAddress) {
      process.supplierDetails = {
        name: facilityName,
        address: facilityAddress,
        gstNo: "GST12345",
      };
      this.valuesForm.patchValue({ facilityName: "", facilityAddress: "" });
      process.showNewSupplierForm = false;
    } else {
      // Handle validation or error display as needed
    }
  }

  delete(id: any) {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      confirmButtonColor: "#81C784",
    }).then((result) => {
      if (result.isConfirmed) {
        this.settingsService.deleteEmailTemplate(id).subscribe(() => {
          this.reload();
        });
      }
    });
  }

  resetAll() {
    this.showForm = false;
    this.selectedId = undefined;
    this.router.navigateByUrl("/traceability/list");
    this.valuesForm.reset();
  }
}

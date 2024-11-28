import {
  Component,
  EventEmitter,
  Input,
  Optional,
  Output,
} from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { ServiceService } from "../services/service.service";
import Swal from "sweetalert2";
import { HttpEventType } from "@angular/common/http";
import { FileService } from "../services/file.service";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { OrderService } from "../services/order.service";
import { firstValueFrom, map, Observable, startWith } from "rxjs";
import { Order, OrderItem } from "../models/order.model";
import { Dialog } from "@angular/cdk/dialog";
import { AddOrderItemComponent } from "../dialog/add-order-item/add-order-item.component";
import { CustomerService } from "../services/customer.service";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-add-purchase-order",
  templateUrl: "./add-purchase-order.component.html",
  styleUrl: "./add-purchase-order.component.css",
})
export class AddPurchaseOrderComponent {
  @Input() close: any; // Input for hierarchical data
  @Input() selectedId: any; // Input for hierarchical data
  @Output() closeChange = new EventEmitter<boolean>();
  photo: any = {};
  showPassword = false;
  loading = false;
  progress: any;
  orderDetails!: any;
  valuesForm = this.fb.group({
    customerId: new FormControl("", [Validators.required]),
    orderNumber: new FormControl("", [Validators.required]), //PO
    deadlineDate: new FormControl(""),
    poDate: new FormControl("", [Validators.required]),
    deliveryDate: new FormControl(""),
  });
  constructor(
    private fb: FormBuilder,
    public services: ServiceService,
    private fileService: FileService,
    private orderService: OrderService,
    private dialog: MatDialog,
    public datepipe: DatePipe,
    private customerService: CustomerService,
    @Optional() private dialogRef: MatDialogRef<AddPurchaseOrderComponent> // if the component is opened from a dialog, that's why optional
  ) {}

  filteredOptions!: Observable<any[]>;
  customers: any = [];

  async ngOnInit() {
    if (this.selectedId) {
      this.orderDetails = await firstValueFrom(
        this.orderService.details(this.selectedId)
      );
      //Setting the values in form
      this.valuesForm.controls.orderNumber.setValue(
        this.orderDetails?.customOrderNumber
      );
      if (this.orderDetails.deadline)
        this.valuesForm.controls.deadlineDate.setValue(
          this.datepipe.transform(this.orderDetails?.deadline, "yyyy-MM-dd")
        );
      if (this.orderDetails.deliveryDate)
        this.valuesForm.controls.deliveryDate.setValue(
          this.datepipe.transform(this.orderDetails?.deliveryDate, "yyyy-MM-dd")
        );
      if (this.orderDetails.customer)
        this.valuesForm.controls.customerId.setValue(
          this.orderDetails?.customer
        );
      if (this.orderDetails.podate)
        this.valuesForm.controls.poDate.setValue(
          this.datepipe.transform(this.orderDetails?.podate, "yyyy-MM-dd")
        );
    } else {
      this.orderDetails = { orderItems: [], orderNotes: [] };
    }

    this.customers = await firstValueFrom(this.customerService.getCustomers());
    this.filteredOptions =
      this.valuesForm.controls.customerId.valueChanges.pipe(
        startWith(""),
        map((value: any) => this._filter(value))
      );
  }
  private _filter(value: string): any {
    if (value != null) {
      const filterValue = value.toLowerCase();
      return this.customers.filter(
        (option: any) =>
          option.firstName?.toLowerCase().includes(filterValue) ||
          option.lastName?.toLowerCase().includes(filterValue)
      );
    }
  }
  validateCustomer() {
    let name = this.valuesForm.controls["customerId"].value?.trim();
    if (name == "") return true;
    return this.customers.some(
      (p: any) => `${p.firstName} ${p.lastName}` === name
    );
  }
  save() {
    // if (this.valuesForm.invalid)
    if (this.valuesForm.controls.orderNumber.value) {
      let name = this.valuesForm.controls["customerId"].value?.trim();

      var data: Order = {
        id: this.orderDetails?.id,
        customOrderNumber: this.valuesForm.controls.orderNumber.value,
        deadline: this.valuesForm.controls.deadlineDate.value || undefined,
        deliveryDate: this.valuesForm.controls.deliveryDate.value || undefined,
        podate: this.valuesForm.controls.poDate.value || undefined,
        orderItems: this.orderDetails?.orderItems,
        orderNotes: this.orderDetails?.orderNotes,
        customerId: this.customers.find(
          (p: any) => `${p.firstName} ${p.lastName}` === name
        ).id,
      };
      const cleanedData = Object.fromEntries(
        Object.entries(data).filter(([_, value]) => value !== undefined && value !== "")
      );
      this.orderService.save(cleanedData).subscribe(() =>
        Swal.fire({
          icon: "success",
          title: "Successfully Saved",
          showConfirmButton: true,
          confirmButtonColor: "#81C784",
        })
      );
    }
  }
  delete() {}
  resetAll() {
    this.close = false;

    this.dialogRef?.close(this.close);

    this.closeChange.emit(this.close);
  }
  public uploadFile = (files: any, type: string) => {
    // ;
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append("file", fileToUpload, fileToUpload.name);
    this.fileService.UploadFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          var file = event.body;

          if (type == "photo") {
            this.photo = { fileName: file.fileName, url: file.url };
          }

          if (file.fileName == null || file.url == null) {
            this.loading = false;
            Swal.fire("Oops !!", "not uploaded.", "error");
          } else {
            // this.loading = false;
            // this.fileService
            // .AddDownload({
            //   blobUrl: file.url,
            //   entityGuid: this.assignment?.guid,
            //   entityName: 'Assignment',
            //   filename: file.fileName,
            // })
            // .subscribe((res: any) => {
            //   this.reload();
            // });
            // Swal.fire('file uploaded successfully.');
          }
        }
      },
      (error: any) => {
        Swal.fire(
          "Oops !!",
          "There is some problem with the file you are trying to upload.",
          "error"
        );
      },
      () => {
        // this.refreshAttachments();
      }
    );
  };
  editItem(item?: OrderItem) {
    const dialog = this.dialog.open(AddOrderItemComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: { item: item },
    });
    dialog.afterClosed().subscribe((res: any) => {
      if (res) {
        if (res.orderItemGuid) {
          var item = this.orderDetails.orderItems.find(
            (item: any) => (item.orderItemId = res.orderItemGuid)
          );
        } else {
          this.orderDetails.orderItems.push(res);
        }
      }
    });
  }
  deleteItem(item: OrderItem) {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        var itemIndex = this.orderDetails.orderItems.findIndex(
          (x: any) => (x.orderItemId = item.orderItemGuid)
        );
        this.orderDetails.orderItems.splice(itemIndex, 1);
      }
    });
  }
}

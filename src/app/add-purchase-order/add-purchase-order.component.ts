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
import { MatDialogRef } from "@angular/material/dialog";
import { OrderService } from "../services/order.service";
import { firstValueFrom } from "rxjs";
import { Order } from "../models/order.model";
import { Dialog } from "@angular/cdk/dialog";
import { AddOrderItemComponent } from "../dialog/add-order-item/add-order-item.component";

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
  orderDetails!: Order;
  valuesForm = this.fb.group({
    orderNumber: new FormControl("", [Validators.required]), //PO
    deadlineDate: new FormControl(""),
    poDate: new FormControl("", [Validators.required]),
    deliveryDate: new FormControl(true),
  });
  constructor(
    private fb: FormBuilder,
    public services: ServiceService,
    private fileService: FileService,
    private orderService: OrderService,
    private dialog:Dialog,

    @Optional() private dialogRef: MatDialogRef<AddPurchaseOrderComponent>
  ) {}
  async ngOnInit() {
    this.orderDetails = await firstValueFrom(
      this.orderService.details(this.selectedId)
    );
    this.valuesForm.controls.orderNumber.setValue(
      this.orderDetails?.customOrderNumber
    );
    // this.valuesForm.controls.orderNumber.setValue(orderDetails.customOrderNumber)
    // this.valuesForm.controls.orderNumber.setValue(orderDetails.customOrderNumber)
  }
  save() {}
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
  addItem()
  {
    const dialog = this.dialog.open(AddOrderItemComponent, {width: "600px", minHeight: "70vh",})
    
  }
}

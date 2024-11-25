import { Component, Optional } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-add-order-item",
  templateUrl: "./add-order-item.component.html",
  styleUrl: "./add-order-item.component.css",
})
export class AddOrderItemComponent {
  loading = false;
  constructor(
    private fb: FormBuilder,
    @Optional() private dialogRef: MatDialogRef<AddOrderItemComponent>
  ) {}
  orderItemForm = this.fb.group({
    productId: new FormControl("", [Validators.required]),
    orderItemGuid: new FormControl("", [Validators.required]),
    quantity: new FormControl("", [Validators.required, Validators.min(1)]),
    style: new FormControl("", [Validators.required]),
    attributeDescription: new FormControl("", [Validators.required]),
    weight: new FormControl("", [Validators.required]),
    color: new FormControl("", [Validators.required]),
    product: new FormControl("", [Validators.required]),
    uom: new FormControl("", [Validators.required]),
  });
  resetForm() {
    this.dialogRef.close();
  }
}

import { Component, Inject, Optional } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { OrderItem } from "../../models/order.model";
import { ProductsService } from "../../services/products.service";
import { firstValueFrom, map, Observable, startWith } from "rxjs";

@Component({
  selector: "app-add-order-item",
  templateUrl: "./add-order-item.component.html",
  styleUrl: "./add-order-item.component.css",
})
export class AddOrderItemComponent {
  filteredOptions!: Observable<any[]>;
  selectProduct(name: any) {}
  loading = false;
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddOrderItemComponent>,
    private productService: ProductsService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
  valuesForm = this.fb.group({
    productId: new FormControl(""),
    quantity: new FormControl(1, [Validators.required, Validators.min(1)]),
    style: new FormControl(""),
    attributeDescription: new FormControl(""),
    weight: new FormControl(""),
    color: new FormControl(""),
    uom: new FormControl("", [Validators.required]),
  });
  resetForm() {
    this.dialogRef.close();
  }
  products: any = [];

  validateProduct() {
    let name = this.valuesForm.controls["productId"].value?.trim();
    if(name=='')return true
    return this.products.some((p: any) => p.name === name);
  }
  private _filter(value: string): any {
    if (value != null) {
      const filterValue = value.toLowerCase();
      return this.products.filter((option: any) =>
        option.name?.toLowerCase().includes(filterValue)
      );
    }
  }
  async ngOnInit() {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.products = await firstValueFrom(this.productService.getProducts());
    this.filteredOptions = this.valuesForm.controls.productId.valueChanges.pipe(
      startWith(""),
      map((value: any) => this._filter(value))
    );

    if (this.data.item) {
      let item: OrderItem = this.data.item;
      this.valuesForm.controls.productId.setValue(item.product);
      this.valuesForm.controls.attributeDescription.setValue(
        item.attributeDescription
      );
      this.valuesForm.controls.quantity.setValue(item.quantity);
      this.valuesForm.controls.style.setValue(item.style);
      this.valuesForm.controls.color.setValue(item.color);
      this.valuesForm.controls.weight.setValue(item.weight);
      this.valuesForm.controls.uom.setValue(item.uom);
    }
  }
  save()
  {
    if(this.valuesForm.valid) {
      this.dialogRef.close({
        productId: this.products.find((x:any)=>x.name ==  this.valuesForm.controls.productId.value)?.id,
        product: this.valuesForm.controls.productId.value,
        attributeDescription: this.valuesForm.controls.attributeDescription.value,
        quantity: this.valuesForm.controls.quantity.value,
        style: this.valuesForm.controls.style.value,
        color: this.valuesForm.controls.color.value,
        weight: this.valuesForm.controls.weight.value,
        orderItemGuid: this.data.item?.orderItemGuid,
        uom: this.valuesForm.controls.uom.value,
      })
    }
  }
}

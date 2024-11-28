import { Component, Inject, Input, Optional } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { OrderService } from "../services/order.service";
import { firstValueFrom } from "rxjs";
import { Router } from "@angular/router";

@Component({
  selector: "app-line-items",
  templateUrl: "./line-items.component.html",
  styleUrl: "./line-items.component.css",
})
export class LineItemsComponent {
  @Input() lineItems: any = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    @Optional() private dialogRef: MatDialogRef<LineItemsComponent>,
    private orderService: OrderService,
    private router: Router,
  ) {}

  async ngOnInit() {
    let orderDetails: any = await firstValueFrom(
      this.orderService.details(this.data)
    );
    this.lineItems = orderDetails.orderItems;
  }
  showTraceability(item:any) {
    this.dialogRef.close();

    this.router.navigate(["/traceability", this.data,item.orderItemGuid ]);
  }
}

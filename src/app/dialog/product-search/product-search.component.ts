import { Component, OnInit } from "@angular/core";
import { MatDialogConfig, MatDialogRef } from "@angular/material/dialog";
import { ProductsService } from "../../services/products.service";

@Component({
  selector: 'app-product-search',
  templateUrl: './product-search.component.html',
  styleUrl: './product-search.component.css'
})
export class ProductSearchComponent {
  products: any[] = [];
  constructor(
    public matdialogRef: MatDialogRef<ProductSearchComponent>,
    private productServices: ProductsService
  ) {}

  ngOnInit(): void {
    this.productServices.getProducts().subscribe((res: any) => {
      this.products = res;
    });
  }
  insert(id: string) {
    this.matdialogRef.close(id);
  }
}

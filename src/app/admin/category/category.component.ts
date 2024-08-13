import { Component } from '@angular/core';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css'],
})

export class CategoryComponent {
  loading = true;
  categories: any[] = [];
  constructor(
    private productServices: ProductsService,
  ) {}
  ngOnInit(): void {
    this.reload();
  }
  reload() {
    this.productServices.getProductCategories().subscribe((res: any) => {
      this.loading = false;
      this.categories = res;
    });
  }
}

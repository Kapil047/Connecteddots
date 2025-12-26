import { Renderer2 } from '@angular/core';
import { Component, EventEmitter, OnInit, Output,ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { HttpEventType } from '@angular/common/http';
import { DataTableDirective } from 'angular-datatables';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { removespecialcharacters } from "../../../app/helpers/utils";
import { ServiceService } from '../../services/service.service';
import { MatDialog } from '@angular/material/dialog';
import { ProductSearchComponent } from '../../dialog/product-search/product-search.component';
import {  AttachmentType, IImageUploadRequest } from '../../models/product.model';
import { MethodType } from '../../models/auth.model';
import { DataTablesResponse } from '../../models/datatables-response.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-category',
  templateUrl: './product-category.component.html',
  styleUrl: './product-category.component.css'
})
export class ProductCategoryComponent {
  
  @Output() public onUploadFinished = new EventEmitter();
  loading = true;
  action='';
  showForm = false;
  selectedCategoryId: string | undefined;
  progress: number = 0;
  editProductMode = false;
  valuesForm = this.fb.group({
    name: new FormControl('', [Validators.required]),
    metaKeywords: new FormControl(),
    metaTitle: new FormControl(),
    metaDescription: new FormControl(),
    description: new FormControl(),
    parentCategoryId: new FormControl(""),
    pictureId: new FormControl(),
    showOnHomePage: new FormControl(),
    includeInTopMenu: new FormControl(),
    displayOrder: new FormControl(0, [Validators.required]),
    slug: new FormControl('', [Validators.required]),
    published: new FormControl(true),
    fullDescription: new FormControl(),
    toggleHTMLCode: new FormControl(false)
  });
  categories: any[] = [];
  images: any[] = [];
  icons: any = [];
  category: any;
  
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  constructor(
    private productServices: ProductsService,
    public services: ServiceService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private renderer:Renderer2,
    private httpClient:HttpClient
  
  ) {}
  ngOnInit(): void {
    this.reload();
    this.loadTable();
  }
  ngAfterViewInit(): void {
    this.datatableElement.dtInstance.then(dtInstance => {
      dtInstance.columns().every(function (this:any) {
        const that = this;
        $('input', this.footer()).on('keyup change', function (event: Event) {
          const inputElement = event.target as HTMLInputElement;
          if (that.search() !== inputElement.value) {
            that
              .search(inputElement.value)
              .draw();
          }
        });
      });
    });
  }
  loadTable() {
    const that = this;
    this.dtOptions = {
      serverSide: true,
      ajax: (dataTablesParameters: any, callback: any) => {

        that.httpClient.post<DataTablesResponse>(`${this.productServices.API_Url}/records`, dataTablesParameters, {})
          .subscribe(
            (resp) => {
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsFiltered,
                data: resp.data,
              });
              that.attachEventListeners();
            },
            (error) => {
              console.error('Server error response:', error);
            }
          );
      },
      columns: [
        {
          title: "Name",
          data: 'name',
        },
        { title: "Published", data: "published" },
        { title: "Display Order	", data: "displayOrder" },
        {
          title: "Actions",
          data: 'actions',
          render: function (data: any, type: any, row: any) {
            return `
             <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.guid}">Edit</button>
            `;
          }
        }
      ]
    };
  }
  attachEventListeners() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');

    editButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.editProductCategory(guid));
      }
    });
  }
  editProductCategory(guid: string) {
    this.router.navigate(['/product-category/edit', guid]);
  }
  changeName(event: any) {
    var slug = removespecialcharacters(event.target.value);
    this.valuesForm.controls.slug.setValue(slug);
  }
  reload() {
    this.productServices.getProductCategories().subscribe((res: any) => {
      this.loading = false;

      this.categories = res;
      console.log({ categories: this.categories });
    });
    this.route.params.subscribe((param: any) => {
      this.action = param['action'];
      if (this.action == 'list') {
      } else if (this.action == 'edit') {
        const id = param['id'];
        this.loading = true;
        this.selectedCategoryId = id;
        this.showForm = true;
        this.productServices
          .getProductCategoryDetails(id)
          .subscribe((res: any) => {
            this.category = res;
            this.loading = false;
            this.valuesForm.controls.name.setValue(res.name);
            this.valuesForm.controls.description.setValue(res.description);
            this.valuesForm.controls.metaDescription.setValue(
              res.metaDescription
            );
            this.valuesForm.controls.metaKeywords.setValue(res.metaKeywords);
            this.valuesForm.controls.metaTitle.setValue(res.metaTitle);
            this.valuesForm.controls.published.setValue(res.published);
            this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
            this.valuesForm.controls.includeInTopMenu.setValue(
              res.includeInTopMenu
            );
            this.valuesForm.controls.parentCategoryId.setValue(
              res.parentCategoryId || ''
            );
            this.valuesForm.controls.published.setValue(res.published);
            this.valuesForm.controls.showOnHomePage.setValue(
              res.showOnHomepage
            );

            this.valuesForm.controls.fullDescription.setValue(
              res.fullDescription
            );
            this.valuesForm.controls.slug.setValue(res.slug);
            if (res.picture) {
              this.images = [];
              this.images.push(res.picture);
            }
            if (res.icon) {
              this.icons = [];
              this.icons.push(res.icon);
            }
          });
      }
    });
  }

  edit(item: {productId:string,displayOrder:number,isFeaturedProduct:boolean  }) {
      {
        if (this.selectedCategoryId) {
          this.productServices
            .mapProductCategory({
              categoryGuid: this.selectedCategoryId,
              productGuid:item.productId ,
              displayOrder: item.displayOrder,
              isFeaturedProduct: item.isFeaturedProduct,
              action: MethodType.edit,
            })
            .subscribe(() => {
            this.editProductMode = false;
            this.reload();
            });
        }
       
      }
      }
 
  removeimage(image: any) {
    this.images.splice(
      this.images.findIndex((i) => i.blob == image.blob),
      1
    );
  }
  removeicon(image: any) {
    this.icons.splice(
      this.icons.findIndex((i: any) => i.blob == image.blob),
      1
    );
  }
  public uploadFile = (files: any, type: string) => {
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append('file', fileToUpload, fileToUpload.name);

    var reader = new FileReader();
    reader.readAsDataURL(fileToUpload)
    reader.onload = () => {
      this.images.push( reader.result)

    }

    this.services.UploadBlobFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          let image = event.body;

          if (this.selectedCategoryId) {
           
            if (type == 'image') {
              var request: IImageUploadRequest = {
                url: image.url,
                fileName: image.fileName,
                guid: this.selectedCategoryId,
                type: 'Category',
                attachmentType:AttachmentType.Image,
              };
              this.loading = true;
              this.images = [];
              this.images.push({ url: image.url, fileName: image.fileName });
    
              this.productServices
                .saveAttachment(request)
                .subscribe(() => (this.loading = false));
            } else {
              var request: IImageUploadRequest = {
                url: image.url,
                fileName: image.fileName,
                guid: this.selectedCategoryId,
                type: 'Category',
                attachmentType:AttachmentType.Icon,
             
              };
              this.loading = true;
              this.productServices
                .saveAttachment(request)
                .subscribe(() => (this.loading = false));
                this.icons = [];
                this.icons.push({ url: image.url, fileName: image.fileName });
      
            }
          }
          this.onUploadFinished.emit(event.body);
        }
      },
      (error) => {
        Swal.fire(
          "Oops !!",
          "There is some problem with the file you are trying to upload.",
          "error"
        );
      }
    );
  };
  save() {
    let parentCategoryId = this.valuesForm.controls.parentCategoryId.value;
    if (parentCategoryId === '') {
      parentCategoryId = null;
    }
    var values: any = {
      guid: this.selectedCategoryId,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
      name: this.valuesForm.controls.name.value ?? '',
      published: this.valuesForm.controls.published.value ?? false,
      parentCategoryId: parentCategoryId,
      description: this.valuesForm.controls.description.value,
      metaDescription: this.valuesForm.controls.metaDescription.value,
      metaKeywords: this.valuesForm.controls.metaKeywords.value,
      fullDescription: this.valuesForm.controls.fullDescription.value,
      includeInTopMenu:
        this.valuesForm.controls.includeInTopMenu.value ?? false,
      metaTitle: this.valuesForm.controls.metaTitle.value,
      showOnHomepage: this.valuesForm.controls.showOnHomePage.value ?? false,
      slug: this.valuesForm.controls.slug.value,
    };
    this.loading = true;
    this.productServices.saveProductCategory(values).subscribe((res) => {
      this.loading = false;
      Swal.fire({
        icon: 'success',
        title: 'Successfully saved',
        showConfirmButton: true,
      });
      this.selectedCategoryId = undefined;
      this.showForm = false;
      this.reload();
    });
  }
  resetAll() {
    this.selectedCategoryId = undefined;
    this.showForm = false;
    this.router.navigateByUrl('/product-category/list');
  }


  deleteProducts(productGuid: string) {
    if (this.selectedCategoryId) {
      this.loading = true;
  
      this.productServices.mapProductCategory( {
        categoryGuid: this.selectedCategoryId,
        productGuid: productGuid,
        displayOrder:this.valuesForm.controls.displayOrder.value ?? 0, 
        isFeaturedProduct: false, 
        action: MethodType.delete 
      }).subscribe((res) => {
        this.loading = false;
        Swal.fire({
          icon: 'success',
          title: 'Successfully Deleted',
          showConfirmButton: true,
        });
        this.reload();
      }, (error) => {
        this.loading = false;
        Swal.fire({
          icon: 'error',
          title: 'Deletion Failed',
          text: error.message,
          showConfirmButton: true,
        });
      });
    }
  }
  
  add() {
    this.valuesForm.reset({
      parentCategoryId: ''  // Reset to default value
    });
    this.selectedCategoryId = undefined;
    this.showForm = true;
  }
  addProduct() {
    const dialog = this.dialog.open(ProductSearchComponent, { width: '800px', height:'80vh' });
    dialog.afterClosed().subscribe((res: any) => {
      if (res) {
        if (this.selectedCategoryId) {
          this.productServices
            .mapProductCategory({
              categoryGuid: this.selectedCategoryId,
              productGuid: res,
              action: MethodType.insert,
            })
            .subscribe(() => {
              this.reload();
            });
        }
      }
    });
  }
  delete(type: string) {
    Swal.fire({
      title: 'Do you want to delete?',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
    }).then((result) => {
      if (result.isConfirmed) {
        if (type == 'product') {
          if (this.selectedCategoryId) {
            this.productServices
              .mapProductCategory({
                categoryGuid: this.selectedCategoryId,
                productGuid: this.selectedCategoryId,
                action: MethodType.delete,
              })
              .subscribe(() => {
                this.reload();
              });
          }
        } else if (type == 'category') {
      
          this.productServices.deleteProductCategory(this.selectedCategoryId).subscribe(() => {
            this.reload();

          });
        }
      }
    });
  }
}

import { HttpEventType } from "@angular/common/http";
import { Component, EventEmitter, OnInit, Output,ViewChild,Renderer2 } from "@angular/core";
import { FormsService } from "../../services/forms.service";
import {
  FormBuilder,
  FormControl,
  FormControlDirective,
  Validators,
} from "@angular/forms";
import {
  AttachmentType,
  IImageUploadRequest,
  IProductCombinationMappingRequest,
  IProductRequest,
  IUpdateProductFormRequest,
} from "../../models/product.model";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { ProductsService } from "../../services/products.service";
import { ServiceService } from "../../services/service.service";
import { removespecialcharacters } from "../../../app/helpers/utils";
import Swal from "sweetalert2";
import { MethodType } from "../../models/auth.model";
import { DataTableDirective } from "angular-datatables";
import { DataTablesResponse } from "../../models/datatables-response.model";
import { HttpClient } from '@angular/common/http';

@Component({
  selector: "app-product",
  templateUrl: "./product.component.html",
  styleUrl: "./product.component.css",
})
export class ProductComponent {
  
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  productTypes: any = [];
  action='';
  taxTypes: any = [];
  forms:any=[];
  selectedFormId: any;
  searchQuery: string = "";
  filterQuery: string = ""; 
  filteredForms: any = [];  
  questions: any = [];

  @Output() public onUploadFinished = new EventEmitter();
  valuesForm = this.fb.group({
    name: new FormControl("", [Validators.required]),
    hsn: new FormControl(),
    sku: new FormControl(),
    metaDescription: new FormControl(),
    shortDescription: new FormControl(),
    fullDescription: new FormControl(),
    adminComment: new FormControl(),
    hasUserAgreement: new FormControl(),
    userAgreementText: new FormControl(),
    isTaxExempt: new FormControl(),
    price: new FormControl(),
    productCost: new FormControl(),
    displayOrder: new FormControl(0),
    published: new FormControl(true),
    toggleHTMLCode: new FormControl(false),
    slug: new FormControl("", [Validators.required]),
    redirectUrl: new FormControl(),
    productType: new FormControl(0, [Validators.required]),
    formId:new FormControl(undefined),
    taxTypes: new FormControl(0, [Validators.required]),
  });
  productTypeId:any = 1;
  errors: any = [];
  progress: number = 0;
  images: any[] = [];
  attachments: any[] = [];
  selectedProductId: string | undefined;
  showForm = false;
  products: any[] = [];
  loading = true;
  combinations: any = [];
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private productServices: ProductsService,
    public services: ServiceService,
  private formService:FormsService ,
private renderer:Renderer2,
private httpClient:HttpClient ) {}
  reload() {
    this.route.params.subscribe((param) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.productServices.getProducts().subscribe((res: any) => {
          this.loading = false;
          this.products = res;
        });
      } else if (this.action == "edit") {
        this.formService.getForms().subscribe((res)=>{
          this.forms=res
          this.filteredForms = res;
        const id = param["id"];
        if (id) {
          
          this.selectedProductId = id;
          this.showForm = true;
          this.productServices.getProductDetails(id).subscribe((res: any) => {
            this.loading = false;
            this.combinations = res.combinations;
            this.valuesForm.controls.name.setValue(res.name);
            this.valuesForm.controls.shortDescription.setValue(
              res.shortDescription
            );
            this.valuesForm.controls.slug.setValue(res.slug);
            this.valuesForm.controls.fullDescription.setValue(
              res.fullDescription
            );
            this.valuesForm.controls.redirectUrl.setValue(res.redirectUrl);
            this.valuesForm.controls.fullDescription.setValue(
              res.fullDescription
            );
            this.valuesForm.controls.metaDescription.setValue(
              res.metaDescription
            );
            this.valuesForm.controls.adminComment.setValue(res.adminComment);
            this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
            this.valuesForm.controls.published.setValue(res.published);
            this.valuesForm.controls.taxTypes.setValue(res.taxCategoryId);
            this.valuesForm.controls.formId.setValue(res.form.guid);
            this.valuesForm.controls.productType.setValue(res.productType.id);
            if (res.picture) {
              this.images = [];
              this.images.push(res.picture);
            }
            if (res.attachments) {
              this.attachments = res.attachments;
            }
            this.forms.forEach((_form: any) => {
              _form.checked = res.forms.some((x: any) => x.guid == _form.guid);
            });
        
          
          });
        
        }
      })
      }
    
    });
  
  }
   changeName(event: any) {
    var slug = removespecialcharacters(event.target.value);
    this.valuesForm.controls.slug.setValue(slug);
  }
  ngOnInit(): void {
    this.loadProductTypes();
    this.loadTaxCategories();
    this.loadFormIds();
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

        that.httpClient.post<DataTablesResponse>(`${this.productServices.APIUrl}/records`, dataTablesParameters, {})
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
              console.error('Server error response:', error); // Log the error response
            }
          );
      },
      columns: [
        {
          title: "Picture",
          data: 'picture',
          render: function(data: any, type: any, row: any) {
            return data && data.url ? `<img src="${data.url}" alt="${row.name}" style="width: 50px; height: auto;"/>` : '';
          }
        },
        {
          title: "Name",
          data: 'name',
        },
        { title: "Published", data: "published" },
        { title: "Display Order	", data: "displayOrder" },
        { title: "Admin Comment", data: "adminComment" },
        {
          title: "Actions",
          data: 'actions', // Add a placeholder data field to avoid validation errors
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
    this.router.navigate(['/product/edit', guid]);
  }
  loadProductTypes() {
    this.productServices.getProductTypes().subscribe((res) => {
      this.productTypes = res;
    });
  }
  loadFormIds(){
    this.formService.getForms().subscribe((res)=>{
      this.forms=res
    })

  }
  loadTaxCategories() {
    this.productServices.getTaxCategoryTypes().subscribe((res) => {
      this.taxTypes = res;
    });
  }
  public uploadFile = (files: any) => {
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append("file", fileToUpload, fileToUpload.name);

    var reader = new FileReader();

    this.services.UploadBlobFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          let image = event.body;
          if (this.selectedProductId) {
            var request: IImageUploadRequest = {
              url: image.url,
              fileName: image.fileName,
              guid: this.selectedProductId,
              type: "Product",
              attachmentType: AttachmentType.Attachment,
            };
            this.loading = true;
            this.productServices
              .saveAttachment(request)
              .subscribe(() => (this.loading = false));
          }

          this.attachments.push({ url: image.url, fileName: image.fileName });
          this.onUploadFinished.emit(event.body);
        }
      },
      (error: any) => {
        Swal.fire(
          "Oops !!",
          "There is some problem with the file you are trying to upload.",
          "error"
        );
      }
    );
  };
  public uploadImage = (files: any) => {
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append("file", fileToUpload, fileToUpload.name);

    var reader = new FileReader();
    reader.readAsDataURL(fileToUpload);
    reader.onload = () => {
      this.images.push(reader.result);
    };

    this.services.UploadBlobFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          let image = event.body;
          if (this.selectedProductId) {
            var request: IImageUploadRequest = {
              url: image.url,
              fileName: image.fileName,
              guid: this.selectedProductId,
              type: "Product",
              attachmentType: AttachmentType.Image,
            };
            this.loading = true;
            this.productServices
              .saveAttachment(request)
              .subscribe(() => (this.loading = false));
          }
          this.images = [];
          this.images.push({ url: image.url, fileName: image.fileName });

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
  removeAttachment(image: any) {
    this.productServices.deleteAttachment(image.id).subscribe();
    this.attachments.splice(
      this.attachments.findIndex((i) => i.blob == image.blob),
      1
    );
  }
  save() {
    if (this.valuesForm.invalid) {
      Object.keys(this.valuesForm.controls).forEach((key) => {
        const controlErrors: any = this.valuesForm.get(key)?.errors;
        if (controlErrors != null) {
          Object.keys(controlErrors).forEach((keyError) => {
            this.errors.push(key + " : " + keyError.toLocaleUpperCase());
          });
        }
      });
      return;
    }
    var values: any = {
      guid: this.selectedProductId,
      adminComment: this.valuesForm.controls.adminComment.value,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
      fullDescription: this.valuesForm.controls.fullDescription.value,
      name: this.valuesForm.controls.name.value ?? "",
      metaDescription: this.valuesForm.controls.metaDescription.value,
      published: this.valuesForm.controls.published.value ?? false,
      shortDescription: this.valuesForm.controls.shortDescription.value,
      slug: this.valuesForm.controls.slug.value,
      redirectUrl: this.valuesForm.controls.redirectUrl.value,
      productTypeId: this.valuesForm.controls.productType.value ?? 0,
      formId:this.valuesForm.controls.formId.value ?? undefined,
      taxCategoryId: this.valuesForm.controls.taxTypes.value ?? 0,
    };
    this.productServices.saveProduct(values).subscribe((res) => {
      Swal.fire({
        icon: "success",
        title: "Successfully saved",
        showConfirmButton: true,
      });
      this.router.navigateByUrl("/product/list");
      this.reload();
      this.resetAll()
    });
  }
  resetAll() {
    this.selectedProductId = undefined;
    this.showForm = false;
    this.router.navigateByUrl("/product/list/");
  }

  edit(id: number) {
    this.router.navigateByUrl(`/product/edit/${id}`);
  }

  filterForms() {
    console.log(this.searchQuery);
    
    this.filteredForms = this.forms.filter((form: any) =>
      form.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  clearSearch() {
    this.searchQuery = "";
    this.filteredForms = this.forms;
  }
  
  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedProductId) {
          this.loading = true;
          this.productServices.deleteProduct(this.selectedProductId).subscribe(
            (res: any) => {
              Swal.fire({
                icon: "success",
                title: "Successfully deleted",
                showConfirmButton: true,
              });
              this.loading=false;
              this.resetAll();

            },
            () => {
              Swal.fire({
                icon: "info",
                title: "The product can't be deleted. It has associated items.",
                showConfirmButton: true,
              });
            }
          );
        }
      }
    });
  }
  toggleRole(form: any) {
    if (this.selectedProductId) {
      var request: IUpdateProductFormRequest = {
        action: form.checked? MethodType.insert:MethodType.delete,
        formId: form.guid,
        productId: this.selectedProductId,
      };
      this.loading = true;
      this.productServices.mapProductForm(request).subscribe((res: any) => {
        this.loading = false;
      });
    }
  }
}

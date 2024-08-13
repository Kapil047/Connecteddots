import { Attribute, Component, NgZone,Renderer2,ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import {
  IBatchRequest,
  ICustomerDataRequest,
  ICustomerRequest,
  IUpdateCustomerBatchRequest,
  IUpdateCustomerCourseRequest,
} from '../../models/customer.model';
import { HttpEventType } from '@angular/common/http';
import { FileService } from '../../services/file.service';
import { CategoryService } from '../../services/category.service';
import { HttpClient } from "@angular/common/http";

import { DataTablesResponse } from "../../models/datatables-response.model";
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { MatDialog } from '@angular/material/dialog';
import { MethodType } from '../../models/auth.model';
import { ServiceService } from "../../services/service.service";
import { DataTableDirective } from 'angular-datatables';



@Component({
  selector: 'app-Customers',
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss',
})
export class CustomersComponent {
  loading = false;
  showPassword = false;
  showCustomerForm = false;
  customers: any = [];
  action: any = '';
  customer: any;
  error:any
  selectedCustomerId: any;
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  constructor(
    private fileService:FileService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private CustomerService: CustomerService,
    private dialog: MatDialog,
    public services: ServiceService,
    private httpClient:HttpClient,
private zone:NgZone,
private renderer: Renderer2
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

        that.httpClient.post<DataTablesResponse>(`${this.CustomerService.API_URL}/records`, dataTablesParameters, {})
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
          title: "Name",
          data: 'firstName',
          render: function(data: any, type: any, row: any) {
            return `${row.firstName} ${row.lastName}`;
          }
        },
        { title: "Email", data: "email" },
        { title: "Active", data: "active" },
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
    // $(document).on('click', '.edit-btn', function() {
    //   const guid = $(this).data('guid');
    //   this.editCustomer(guid);


      
    // });
    // $(document).on('click', '.delete-btn', function() {
    //   const guid = $(this).data('guid');
    //   this.deleteCustomer(guid);
    // });
  }

 
  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param['action'];
      if (this.action == 'list') {
        this.loading = true;
        this.CustomerService.getCustomers().subscribe((res: any) => {
          this.loading = false;
          this.customers = res;
          this.customers.forEach((customer:any) => {
            customer.mobile = customer.attributes.find((x:any)=>x.key.toLowerCase()=="mobile")?.value
          });
          this.showCustomerForm = false;
        });
      } else if (this.action == 'edit') {
        
        const id = param['id'];
        this.selectedCustomerId = id;

       this.showCustomerForm=true
      }
      
    });
  }
  editCustomer(guid: string) {
    this.router.navigate(['/customer/edit', guid]);
  }

  deleteCustomer(guid: string) {
    Swal.fire({
      title: 'Do you want to delete?',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#81C784'
    }).then((result) => {
      if (result.isConfirmed) {
        this.loading = true;
        this.CustomerService.deleteCustomer(guid).subscribe(
          () => {
            Swal.fire({
              icon: 'success',
              title: 'Successfully deleted',
              showConfirmButton: true,
              confirmButtonColor: '#81C784'
            });
            this.loading = false;
            this.reload();
          },
          () => {
            Swal.fire({
              icon: "info",
              title: "The customer can't be deleted. It has associated items.",
              showConfirmButton: true,
            });
            this.loading = false;
          }
        );
      }
    });
  }

  attachEventListeners() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');

    editButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.editCustomer(guid));
      }
    });

    deleteButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.deleteCustomer(guid));
      }
    });
  }
  add() {
    this.showCustomerForm = true;
  }

  edit(section: string, id: any) {
    this.router.navigateByUrl(`/customer/edit/${id}`);
  }

  delete() {
    Swal.fire({
      title: 'Do you want to delete?',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#81C784'
    }).then((result) => {
      if (result.isConfirmed) {
        if(this.selectedCustomerId){
          this.loading = true;
          this.CustomerService.deleteCustomer(this.selectedCustomerId).subscribe((res) => {
            Swal.fire({
              icon: 'success',
              title: 'Successfully deleted',
              showConfirmButton: true,
              confirmButtonColor: '#81C784'
            });
            this.loading = false;
            this.loadTable();
            this.resetAll();
          },
          () => {
            Swal.fire({
              icon: "info",
              title: "The product can't be deleted. It has associated items.",
              showConfirmButton: true,
            });
          });
        }
      }
    });
  }
 
  resetAll() {
    this.selectedCustomerId = undefined;
    this.showCustomerForm = false;
    this.router.navigateByUrl('/customer/list');
    // this.loadTable();
  }
  
  onCloseFromChild(closeValue: boolean) {

    this.zone.run(() => {
      this.showCustomerForm = closeValue;
      this.resetAll();
      this.loadTable();
    });
  }
  
}

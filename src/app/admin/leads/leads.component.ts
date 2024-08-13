import { Attribute, Component, NgZone, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { UserService } from "../../services/user.service";
import { PropertyService } from "../../services/property.service";
import { CustomerService } from "../../services/customer.service";
import { ProductsService } from "../../services/products.service";
import { LeadService } from "../../services/lead.service";
import { Renderer2 } from "@angular/core";

import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CommonModule } from "@angular/common";

import Swal from "sweetalert2";

import {
  ILeadDataRequest,
  ILeadDetails,
  ILeadStatus,
} from "../../models/lead.model";
import { ServiceService } from "../../services/service.service";
import { parseJwt } from "../../utils";
import { MatDialog } from "@angular/material/dialog";
import { AddPropertyComponent } from "../../add-property/add-property.component";
import { AddCustomerComponent } from "../../add-customer/add-customer.component";
import { DataTableDirective } from "angular-datatables";
import { Config } from 'datatables.net';
import { HttpClient } from "@angular/common/http";
import { DataTablesResponse } from "../../models/datatables-response.model";import { Observable, map, startWith } from "rxjs";


@Component({
  selector: "app-leads",
  templateUrl: "./leads.component.html",
  styleUrl: "./leads.component.css",
})
export class LeadsComponent {
  myControl = new FormControl('');
  filteredOptions!: Observable<ILeadDetails[]>;

  // {
  //   configuration : this.valuesForm.controls['configuration']?.value?.toString(),
  //   area : this.valuesForm.controls['area']?.value?.toString(),
  //   floorNumber:this.valuesForm.controls['floorNo']?.value?.toString(),
  //   facing:this.valuesForm.controls['facing']?.value?.toString(),
  //   propertyAge:this.valuesForm.controls['propertyAge']?.value?.toString(),
  // }
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;

  dtOptions: any = {};
  assign(leadId: string) {
    this.loading = true;
    this.leadService.assign(leadId).subscribe((res) => {
      this.loading = false;
      this.reload();
    });
  }
  showFollowUp = false;
  action='';
  loading = false;
  progress: any;
  showLeadForm = false;
  leads: ILeadDetails[] = [];
  propertyDetails: any = [];
  customerDetails: any = [];
  productDetails: any = [];
  selectedLead: any;
  error: any;
  selectedLeadId: any;
  users: any = [];
  customers: any = [];
  properties: any = [];
  products: any = [];
  leadSource: any = [];
  leadsStatus: ILeadStatus[] = [];
  filteredSubStatus: ILeadStatus[] = [];
  enableProperty:boolean=false
  valuesForm = this.fb.group({
    leadName: new FormControl("", [Validators.required]),
    email: new FormControl("", [Validators.required, Validators.email]),
    cellphone: new FormControl(""),
    propertyId: new FormControl(""),
    productId: new FormControl(""),
    customerId: new FormControl(""),
    leadSource: new FormControl("", [Validators.required]),
    inputComments: new FormControl(),
    leadStatus: new FormControl("new"),
    leadSubStatus: new FormControl("", [Validators.required]),
    assignedTo: new FormControl(""),
    followUpNotes: new FormControl(""),
    followUpDate: new FormControl(new Date()),

    // configuration: new FormControl(''),
    // area:new FormControl(''),
    // floorNo:new FormControl(''),
    // facing:new FormControl(''),
    // propertyAge:new FormControl(''),
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private leadService: LeadService,
    private userService: UserService,
    private customerService: CustomerService,
    private propertyService: PropertyService,
    private productService: ProductsService,
    public services: ServiceService,
    private dialog: MatDialog,
    private httpClient:HttpClient,
    private renderer :Renderer2
  ) {}

  private _filter(value: string): ILeadDetails[] {
    const filterValue = value.toLowerCase();
    this.valuesForm.controls.leadName.setValue(filterValue);
    return this.leads.filter(option => option.leadName.toLowerCase().includes(filterValue));
  }
  ngOnInit(): void {
    let token: any = localStorage.getItem("userToken");
      const roles = JSON.parse(parseJwt(token).Roles);
      const role = roles[0].Pages
      role.forEach((item:any)=>{
        if(item.name == 'properties')
        {
          this.enableProperty=true
        }
      })

    this.reload();
    this.loadTable()
  }
  loadTable()
  {

    const that = this;
    this.dtOptions = {
      
      serverSide: true, // Set the flag
      ajax: (dataTablesParameters: any, callback:any) => {
        that.httpClient.post<DataTablesResponse>(`${this.leadService.API_URL}/records`, dataTablesParameters, {}).subscribe((resp) => {
          callback({
            recordsTotal: resp.recordsTotal,
            recordsFiltered: resp.recordsFiltered,
            data: resp.data,
          });
          that.attachEventListeners();
        });
      },
      columns: [
        {
          title: "Lead Name",
          data: "leadName",
        },
        {
          title: "Phone",
          data: "phoneNumber",
        },
        {
          title: "Email",
          data: "email",
        },
        {
          title: "FollowUp",
          data: "followUp",
          render: function (data:any) {
            if (data == null) return null;
            var date = new Date(data);
            var month = date.getMonth() + 1;
            return (
              date.getDate() +
              "-" +
              (month.toString().length > 1 ? month : "0" + month) +
              "-" +
              date.getFullYear()
            );
          },
        },
        {
          title: "Assigned To",
          data: "assignedTo",
        },
        {
          title: "Actions",
          data: 'actions', // Add a placeholder data field to avoid validation errors
          render: function (data: any, type: any, row: any) {
            return `
             <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.guid}">Edit</button>
            `;
          }
        }
      ],
    };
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
      // const athis= this;
      // $("tbody").on("click", "tr", function (e) {
      //   e.preventDefault();
      //   const that = this;
      //   var oTable = dtInstance;
      //   oTable.rows(".selected").nodes().to$().removeClass("selected");
      //   $(that).toggleClass("selected");
      //   var pos = oTable.row(that).index();
      //   var row: any = oTable.row(pos).data();

      //   athis.router.navigateByUrl("/leads/edit/" + row.guid);
      // });
    });
  }
  attachEventListeners() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');

    editButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.editlead(guid));
      }
    });
  }
  editlead(guid: string) {
    this.router.navigate(['/leads/edit', guid]);
  }

  loadCustomers() {
    this.customerService.getCustomers().subscribe((res: any) => {
      this.customers = res;
    });
  }

  loadProperties() {
    this.propertyService.getProperties().subscribe((res: any) => {
      this.properties = res;
    });
  }
  loadProducts() {
    this.productService.getProducts().subscribe((res: any) => {
      this.products = res;
    });
  }
  loadUsers() {
    this.userService.getUsers().subscribe((res: any) => {
      this.users = res;
    });
  }
  loadLeadSource() {
    this.leadService.getLeadSource().subscribe((res: any) => {
      this.leadSource = res;
    });
  }

  toggleDetails(lead: any) {
    if (this.selectedLead && this.selectedLead.leadName === lead.leadName) {
      this.selectedLead = null;
    } else {
      this.leadService.getLeadDetails(lead.guid).subscribe((res: any) => {
        this.selectedLead = res;
        this.selectedLead.attributes.map((attr: any) => {
          attr.key = attr.key.charAt(0).toUpperCase() + attr.key.slice(1);
        });
      });
    }
  }
  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      this.loading = true;
      this.loadProperties();
      this.loadProducts();
      this.loadUsers();
      // this.loadCustomers();
      this.loadLeadSource();

      this.customerService.getCustomers().subscribe((res: any) => {
        this.customers = res;

        if (this.action == "list") {
          this.loading = true;
          this.leadService.getLeads().subscribe((res: any) => {
            this.loading = false;
            this.leads = res;
            this.showLeadForm = false;
            this.filteredOptions = this.myControl.valueChanges.pipe(
              startWith(''),
              map(value => this._filter(value || '')),
            );
          });
        } else if (this.action == "edit") {
          const id = param["id"];
          this.selectedLeadId = id;
          this.loading = true;

          this.leadService.getLeadDetails(id).subscribe((res: any) => {
            this.selectedLead = res;
            this.loading = false;
            this.showLeadForm = true;
            this.valuesForm.controls.leadName.setValue(res.leadName);
            this.valuesForm.controls.email.setValue(res.email);
            this.valuesForm.controls.inputComments.setValue(res.remarks);
            this.valuesForm.controls.cellphone.setValue(res.phoneNumber);
            if (res.propertyDetails)
              this.valuesForm.controls.propertyId.setValue(
                res.propertyDetails?.guid
              );
            if (res.customer)
              this.valuesForm.controls.customerId.setValue(res.customer?.guid);

        

            this.valuesForm.controls.productId.setValue(
              res.productDetails?.guid
            );
            this.valuesForm.controls.leadSource.setValue(res.source?.id);
            this.leadsStatus = res.availableStatus;
            this.valuesForm.controls.leadStatus.setValue(res.status?.id);

            let status = res.status;
            if (res.status?.subStatus) {
              status = res.status?.status;
              this.valuesForm.controls.leadStatus.setValue(
                res.status?.status?.id
              );
              this.loadSubStatusValue(
                res.status?.status?.id,
                res.status.subStatus.id
              );
            } else {
              this.leadService
                .getLeadStatusDetails(status.id)
                .subscribe((status) => {
                  this.loadStatusControls(status);
                });
            }

            this.valuesForm.controls.leadSubStatus.setValue(
              res.status?.status?.id
            );

            this.valuesForm.controls.assignedTo.setValue(res.assignedTo?.id);

            this.propertyDetails = res.propertyDetails;
            this.customerDetails = res.customer;

            // res.attributes.forEach(
            //   (attribute: { key: string; value: string }) => {
            //     if (attribute.key == 'configuration')
            //       this.valuesForm.controls.configuration.setValue(attribute.value);
            //     if (attribute.key == 'area')
            //       this.valuesForm.controls.area.setValue(attribute.value);
            //     if (attribute.key == 'floorNumber')
            //       this.valuesForm.controls.floorNo.setValue(attribute.value);
            //     if (attribute.key == 'facing')
            //       this.valuesForm.controls.facing.setValue(attribute.value);
            //     if (attribute.key == 'propertyAge')
            //       this.valuesForm.controls.propertyAge.setValue(attribute.value);

            //   }

            // );
          });
        }
      });
    });
  }

  add() {
    this.leadService.getLeadStatus().subscribe((_leadStatus: any) => {
      this.leadsStatus = _leadStatus;
    })
    this.showLeadForm = true;
    this.valuesForm.reset();
  }
  save() {
    // if (!this.valuesForm.controls.leadStatus.value) {
    //   Swal.fire({ title: "*Required", text: "Please choose status" });
    //   return;
    // }
    if (this.control && !this.valuesForm.controls.inputComments.value) {
      Swal.fire({ title: "*Required", text: "Please input status remarks" });
      return;
    }
    {
    }
    var request: ILeadDataRequest = {
      guid: this.selectedLeadId,
      leadName: this.valuesForm.controls.leadName.value ?? undefined,
      email: this.valuesForm.controls.email.value ?? undefined,
      phoneNumber: this.valuesForm.controls.cellphone.value ?? undefined,
      source: this.valuesForm.controls.leadSource.value ?? undefined,
      status:
        this.valuesForm.controls.leadSubStatus.value ??
        this.valuesForm.controls.leadStatus.value,
      propertyId: this.valuesForm.controls.propertyId.value ?? undefined,
      customerId: this.valuesForm.controls.customerId.value ?? undefined,
      productId: this.valuesForm.controls.productId.value ?? undefined,
      assignedTo: this.valuesForm.controls.assignedTo.value ?? undefined,
      remarks: this.valuesForm.controls.inputComments.value,
    };
    if (
      this.valuesForm.controls.customerId.value &&
      this.valuesForm.controls.customerId.value != ""
    ) {
      request.customerId = this.valuesForm.controls.customerId.value;
    }

    if (
      this.valuesForm.controls.propertyId.value &&
      this.valuesForm.controls.propertyId.value != ""
    ) {
      request.propertyId = this.valuesForm.controls.propertyId.value;
    }

    if (
      this.valuesForm.controls.productId.value &&
      this.valuesForm.controls.productId.value != ""
    ) {
      request.productId = this.valuesForm.controls.productId.value;
    }

    this.loading = true;
    this.leadService.saveLead(request).subscribe(
      (res: any) => {
        this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          // this.router.navigateByUrl(`/customer/edit/${res.message.guid}`);
          this.router.navigateByUrl(`/leads/list`);
          this.reload();
          this.resetAll();
        }
      },
      (error: any) => {
        this.loading = false;

        if (error.error == "DUPLICATE_EMAIL") {
          Swal.fire({
            icon: "error",
            title: "Email Id already registered",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
        }
      }
    );
  }
  addFollowUp() {
    if (this.valuesForm.controls.followUpDate.value) {
      this.leadService
        .addFollowUp({
          followUpDate: this.valuesForm.controls.followUpDate.value,
          leadId: this.selectedLeadId,
          notes: this.valuesForm.controls.followUpNotes.value ?? undefined,
        })
        .subscribe((res: any) => {
          this.showFollowUp = false;
          this.reload();
        });
    }
  }
  edit(section: string, id: any) {
    this.router.navigateByUrl(`/leads/edit/${id}`);
  }

 

  resetAll() {
    this.selectedLeadId = undefined;
    this.showLeadForm = false;
    this.router.navigateByUrl("/leads/list");
  }
  onCustomerChange( event: any) {
    var type = event.target.value;
    if (type == "addnew") {
      const dialog = this.dialog.open(AddCustomerComponent, {
        width: "800px",
        maxHeight: "90vh",
      });
      dialog.afterClosed().subscribe((res: any) => {
        if (res)
          this.customerService
            .getCustomerDetails(res)
            .subscribe((customerDetails: any) => {
              this.loadCustomers();
              this.valuesForm.controls.customerId.setValue(customerDetails);
              this.customerDetails = customerDetails;

             this.customerDetails.mobile =  this.customerDetails.attributes.find((x:any)=>x.key.toLowerCase()=="mobile")?.value
            });
      });
    } else if (type == "") {
    } 
     else {
      this.customerService
        .getCustomerDetails(event.target.value)
        .subscribe((res) => {
          this.customerDetails = res;

          this.customerDetails.mobile =  this.customerDetails.attributes.find((x:any)=>x.key.toLowerCase()=="mobile")?.value
        
        });
    }
  }

  onPropertyChange(event: any) {
    var type = event.target.value;
    if (type == "addnew") {
      const dialog = this.dialog.open(AddPropertyComponent, {
        width: "80wh",
        maxHeight: "90vh",
      });
      dialog.afterClosed().subscribe((res: any) => {
        if (res)
          this.propertyService
            .getPropertyDetails(res)
            .subscribe((propertyDetails: any) => {
              this.loadProperties();
              this.valuesForm.controls.propertyId.setValue(propertyDetails);
              this.propertyDetails = propertyDetails;
            });
      });
    } else if (type == "") {
    } else {
      
      this.propertyService
        .getPropertyDetails(event.target.value)
        .subscribe((res) => {
          this.propertyDetails = res;
        });
    }
  }

  onProductChange(type: any, event: any) {
    if (type == "add") {
      this.productService
        .getProductDetails(event.target.value)
        .subscribe((res) => {
          this.productDetails = res;
        });
    }
  }

  onStatusChange(event: any) {
    const selectedStatusId = event.target.value;
    this.loadSubStatusValue(selectedStatusId);
  }
  loadSubStatusValue(selectedStatusId: any, selectedValue?: any) {
    this.leadService
      .getLeadStatusDetails(selectedStatusId)
      .subscribe((selectedStatus: any) => {
        if (selectedStatus && selectedStatus.subStatus)
          this.filteredSubStatus = selectedStatus.subStatus;
        if (this.filteredSubStatus.length > 0) {
          if (!selectedValue) selectedValue = selectedStatus.subStatus[0].id;
          this.valuesForm.controls.leadSubStatus.setValue(selectedValue);
        }
        this.loadStatusControls(selectedStatus);
      });
  }
  control: any;
  loadStatusControls(selectedStatus: any) {
    let _status =
      this.valuesForm.controls.leadSubStatus.value ??
      this.valuesForm.controls.leadStatus.value;
    if (_status == null) return;

    let status = selectedStatus;
    if (selectedStatus.subStatus?.length > 0)
      status = selectedStatus.subStatus.find((l: any) => l.id === _status);
    if (status && status.inputRequried) {
      this.control = {
        control: status?.inputControlType,
        notes: status?.inputNotes,
      };
    } else {
      this.control = undefined;
    }
  }

  filterStatus(type: string) {
    let status = this.leadsStatus;
    if (type == "parent") {
      return status.filter((x) => !x.parentStatus);
    }
    return status;
  }
  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedLeadId) {
          this.loading = true;
          this.leadService.deleteLead(this.selectedLeadId).subscribe(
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
  
  deleteFollowUp(followUpId: any) {
    this.loading = true;
    this.leadService.deleteFollowUp(followUpId).subscribe(() => {
      this.loading = false;
      this.reload();
    });
  }
}

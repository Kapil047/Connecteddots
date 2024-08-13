import { Component } from '@angular/core';
import { Route } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { SubmissionService } from '../../services/submission.service';
import { FormsService } from '../../services/forms.service';
import { CustomerService } from '../../services/customer.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-submissions',
  templateUrl: './submissions.component.html',
  styleUrl: './submissions.component.css'
})
export class SubmissionsComponent {
  customers:any=[]
  customerDetail:any=[]
  formGuid:any=''
  formName:any=''
  selectedIndex: number | null = null;
  selectedCustomer: string | null = null;
  customerDetails: any = null;
  uniqueCustomerResponses: any[] = [];
constructor(private route:ActivatedRoute,private submissions:SubmissionService,private formService:FormsService,private customerService:CustomerService,
  private router:Router
){}

  ngOnInit(){

    this.route.params.subscribe((_param:any)=>{
      this.formGuid = _param['id']
      this.formService.getFormDetails(_param['id']).subscribe((res:any)=>{
        this.formName=res.name
      this.customers=res.formResponses
      this.uniqueCustomerResponses = this.getUniqueCustomerResponses();
      this.customerDetail = this.uniqueCustomerResponses
      })
    })
   
  }
  getUniqueCustomerResponses(): any[] {
    const uniqueCustomerGuids = new Set();
    const uniqueResponses = [];

    for (const response of this.customers) {
      if (!uniqueCustomerGuids.has(response.customerGuid)) {
        uniqueCustomerGuids.add(response.customerGuid);
        uniqueResponses.push(response);
      }
    }
    return uniqueResponses;
  }

  
  toggleDetails(index: number, customerGuid: string): void {
    if (this.selectedIndex === index && this.selectedCustomer === customerGuid) {
      this.selectedIndex = null;
      this.selectedCustomer = null;
      this.customerDetails = null;
    } else {
      this.selectedIndex = index;
      this.selectedCustomer = customerGuid;
      this.fetchCustomerDetails(customerGuid);
    }
  }
  fetchCustomerDetails(customerGuid: string): void {
    // this.http.get(`/api/customer/${customerGuid}`).subscribe(data => {
    //   this.customerDetails = data;
    // });
    this.customerService.getCustomerDetails(customerGuid).subscribe((res: any) => {
      let data=this.filter(res)
      this.customerDetails = data;
      
      
    })
  }
  filter (res:any){
    const customerGuids = res.formResponses.map((response:any) => response.customerGuid);
    return Array.from(new Set(customerGuids));
  }
 
  view(type:any,id:any){
    const queryParams = { customerGuid: id };
    const urlTree = this.router.createUrlTree([], { queryParams });
    const queryString = urlTree.toString().split('?')[1]; // Extract the query string
    const fullUrl = `/view/submissions/${this.formGuid}?${queryString}`;
    
    window.open(fullUrl, '_blank');
    
  }
  delete(type:any,id:any){
    Swal.fire({
      title: 'Do you want to delete?',
      showCancelButton: true,
      confirmButtonColor: '#81C784',
      confirmButtonText: 'Yes, Delete',
    }).then((result) => {
      if (result.isConfirmed) {
        this.formService.deleteFormResponse(id).subscribe((res)=>{
          Swal.fire({
            icon: "success",
            title: "Successfully deleted",
            showConfirmButton: true,
            confirmButtonColor: '#81C784',
            
          });
        })
      }})
  }

}

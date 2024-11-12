import { HttpClient } from "@angular/common/http";
import { Component, Renderer2, ViewChild } from "@angular/core";
import { DataTableDirective } from "angular-datatables";
import { DataTablesResponse } from "../models/datatables-response.model";
import { OrderService } from "../services/order.service";
import { Router } from "@angular/router";
import Swal from "sweetalert2";

@Component({
  selector: "app-purchase-order",
  templateUrl: "./purchase-order.component.html",
  styleUrl: "./purchase-order.component.css",
})
export class PurchaseOrderComponent {
  showForm = false;
  loading = false;
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;

  dtOptions: any = {};
  constructor(
    private httpClient: HttpClient,
    private orderService: OrderService,
    private renderer: Renderer2,
    private router: Router
  ) {}
  add() {}
  delete(guid: string) {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      confirmButtonColor: "#81C784",
    }).then((result) => {
      if (result.isConfirmed) {
        this.loading = true;
        // this.CustomerService.deleteCustomer(guid).subscribe(
        //   () => {
        //     Swal.fire({
        //       icon: "success",
        //       title: "Successfully deleted",
        //       showConfirmButton: true,
        //       confirmButtonColor: "#81C784",
        //     });
        //     this.loading = false;
        //     this.reload();
        //   },
        //   () => {
        //     Swal.fire({
        //       icon: "info",
        //       title: "The customer can't be deleted. It has associated items.",
        //       showConfirmButton: true,
        //     });
        //     this.loading = false;
        //   }
        // );
      }
    });
  }

  attachEventListeners() {
    const editButtons = document.querySelectorAll(".edit-btn");
    const deleteButtons = document.querySelectorAll(".delete-btn");

    editButtons.forEach((button) => {
      const guid = button.getAttribute("data-guid");
      if (guid) {
        this.renderer.listen(button, "click", () => this.edit(guid));
      }
    });

    deleteButtons.forEach((button) => {
      const guid = button.getAttribute("data-guid");
      if (guid) {
        this.renderer.listen(button, "click", () => this.delete(guid));
      }
    });
  }
  edit(guid: string) {
    this.router.navigate(["/customer/edit", guid]);
  }

  loadTable() {
    const that = this;
    this.dtOptions = {
      serverSide: true,
      ajax: (dataTablesParameters: any, callback: any) => {
        that.httpClient
          .post<DataTablesResponse>(
            `${this.orderService.API_URL}/records`,
            dataTablesParameters,
            {}
          )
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
              console.error("Server error response:", error); // Log the error response
            }
          );
      },
      columns: [
        {
          title: "Name",
          data: "firstName",
          render: function (data: any, type: any, row: any) {
            return `${row.firstName} ${row.lastName}`;
          },
        },
        { title: "Email", data: "email" },
        { title: "Active", data: "active" },
        {
          title: "Actions",
          data: "actions", // Add a placeholder data field to avoid validation errors
          render: function (data: any, type: any, row: any) {
            return `
             <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.guid}">Edit</button>
            `;
          },
        },
      ],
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
}

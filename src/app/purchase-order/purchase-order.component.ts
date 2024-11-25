import { HttpClient } from "@angular/common/http";
import { AbstractType, Component, NgZone, Renderer2, ViewChild } from "@angular/core";
import { DataTableDirective } from "angular-datatables";
import { DataTablesResponse } from "../models/datatables-response.model";
import { OrderService } from "../services/order.service";
import { ActivatedRoute, Router } from "@angular/router";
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

  selectedId: string | undefined;
  dtOptions: any = {};
  constructor(
    private httpClient: HttpClient,
    private orderService: OrderService,
    private router: Router,
    private route: ActivatedRoute,
private zone:NgZone,

  ) {}
  ngOnInit() {
    this.route.params.subscribe((param: any) => {
      const id = param["id"];
      if (id) {
        this.showForm = true;
        this.selectedId = id;
      } else {
        this.loadTable();
      }
    });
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
            },
            (error) => {
              console.error("Server error response:", error); // Log the error response
            }
          );
      },
      columns: [
        {
          title: "Order Number",
          data: "customOrderNumber", // Backend property name
        },
        {
          title: "Billing Address ID",
          data: "billingAddressId", // Backend property name
        },
        {
          title: "Customer ID",
          data: "customerId", // Backend property name
        },

        {
          title: "Order Status",
          data: "orderStatusId", // Backend property name
        },
        {
          title: "Created On",
          data: "createdOnUtc", // Backend property name
          render: function (data: any) {
            const date = new Date(data);
            return date.toLocaleDateString(); // Format date for display
          },
        },
        {
          title: "Actions",
          data: "actions", // No backend property, used for actions
          orderable: false, // Disable sorting
          searchable: false, // Disable searching
          render: function (data: any, type: any, row: any) {
            return `
              <button id="edit-btn" class="inline-flex items-center justify-center rounded-md border border-indigo-600  px-4 py-2 text-sm font-medium text-indigo-600 shadow-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto" data-id="${row.id}">
                Edit
              </button>
              <button id="traceability-btn" class="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto" data-id="${row.id}">
                Traceability
              </button>`;
          },
        },
      ],
    };
    $(document).on("click", "#edit-btn", function () {
      const guid = $(this).data("id");
      that.router.navigate(["/po/", guid]);
    });
    $(document).on("click", "#traceability-btn", function () {
      const guid = $(this).data("id");
      that.router.navigate(["/traceability/", guid]);
    });
  }

  onCloseFromChild(closeValue: boolean) {

    this.zone.run(() => {
      this.showForm = closeValue;
      this.resetAll();
      this.loadTable();
    });
  }

  resetAll() {
    this.selectedId = undefined;
    this.showForm = false;
    this.router.navigateByUrl('/po');
  }
}

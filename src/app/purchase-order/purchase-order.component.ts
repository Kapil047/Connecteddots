import { HttpClient } from "@angular/common/http";
import {
  AbstractType,
  Component,
  NgZone,
  Renderer2,
  ViewChild,
} from "@angular/core";
import { DataTableDirective } from "angular-datatables";
import { DataTablesResponse } from "../models/datatables-response.model";
import { OrderService } from "../services/order.service";
import { ActivatedRoute, Router } from "@angular/router";
import Swal from "sweetalert2";
import { MatDialog } from "@angular/material/dialog";
import { LineItemsComponent } from "../line-items/line-items.component";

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
    private zone: NgZone,
    private dialog: MatDialog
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
          title: "Customer",
          data: "customer", // Backend property name
        },
        {
          title: "PO Date",
          data: "podate", // Backend property name,
          render: function (data: any) {
            if (!data) {
              return ""; // Return an empty string or placeholder if data is null or undefined
            }

            const date = new Date(data);
            if (isNaN(date.getTime())) {
              return "Invalid Date"; // Handle cases where data is not a valid date
            }

            return date.toLocaleDateString(); // Format valid date for display
          },
        },

        {
          title: "Deadline Date",
          data: "deadline", // Backend property name,
          render: function (data: any) {
            if (!data) {
              return ""; // Return an empty string or placeholder if data is null or undefined
            }

            const date = new Date(data);
            if (isNaN(date.getTime())) {
              return "Invalid Date"; // Handle cases where data is not a valid date
            }

            return date.toLocaleDateString(); // Format valid date for display
          },
        },

        {
          title: "Delivery Date",
          data: "deliveryDate", // Backend property name,
          render: function (data: any) {
            if (!data) {
              return ""; // Return an empty string or placeholder if data is null or undefined
            }

            const date = new Date(data);
            if (isNaN(date.getTime())) {
              return "Invalid Date"; // Handle cases where data is not a valid date
            }

            return date.toLocaleDateString(); // Format valid date for display
          },
        },
        {
          title: "Created On",
          data: "createdOnUtc", // Backend property name
          render: function (data: any) {
            if (!data) {
              return ""; // Return an empty string or placeholder if data is null or undefined
            }

            const date = new Date(data);
            if (isNaN(date.getTime())) {
              return "Invalid Date"; // Handle cases where data is not a valid date
            }

            return date.toLocaleDateString(); // Format valid date for display
          },
        },
        {
          title: "Actions",
          data: "actions", // No backend property, used for actions
          orderable: false, // Disable sorting
          searchable: false, // Disable searching
          render: function (data: any, type: any, row: any) {
            return `
            <div class="flex gap-2">
              <button id="edit-btn" class="inline-flex items-center justify-center rounded-md border border-indigo-600  px-2 py-1 text-xs font-medium text-indigo-600 shadow-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto" data-id="${row.id}">
                Edit
              </button>
              <button id="traceability-btn" class="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-2 py-1 text-xs font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto" data-id="${row.id}">
                Traceability
              </button>
            </div>`;
          },
        },
      ],
    };
    
    $(document).on("click", "#edit-btn", function () {
      const guid = $(this).data("id");
      that.router.navigate(["/po/", guid]);
    });
    $(document).on("click", "#traceability-btn", function (data: any) {
      const guid = $(this).data("id");
      that.dialog.open(LineItemsComponent, {
        maxHeight: "90vh",
        width: "600px",
        data: guid,
      });
      // that.router.navigate(["/traceability/", guid]);
    });
  }

  // Function to generate HTML for nested row
  format(orderItems: any): string {
    if (!orderItems || orderItems.length === 0) {
      return "<div>No order items available</div>";
    }

    let html =
      '<table class="nested-table"><thead><tr><th>Product</th><th>Quantity</th><th>Price</th></tr></thead><tbody>';
    orderItems.forEach((item: any) => {
      html += `<tr><td>${item.product}</td><td>${item.quantity}</td><td>${item.price}</td></tr>`;
    });
    html += "</tbody></table>";

    return html;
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
    this.router.navigateByUrl("/po");
  }
}

import {
  Attribute,
  Component,
  Renderer2,
  ViewChild,
  AfterViewInit,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { QuestionsService } from "../../services/questions.service";
import { DataTableDirective } from "angular-datatables";
import { MatDialog } from "@angular/material/dialog";
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

import Swal from "sweetalert2";
import { IQuestionDataRequest } from "../../models/forms.model";
import { AddOptionsComponent } from "../../dialog/add-options/add-options.component";
import { ServiceService } from "../../services/service.service";

import { DataTablesResponse } from "../../models/datatables-response.model";
import { HttpClient } from "@angular/common/http";
@Component({
  selector: "app-questions",
  templateUrl: "./questions.component.html",
  styleUrl: "./questions.component.css",
})
export class QuestionsComponent {
  loading = true;
  action = "";
  progress: any;
  showQuestionForm = false;
  questions: any = [];
  question: any;
  error: any;
  selectedQuestionId: any;
  options: any = [];
  resQuestionId: any;
  enableAddButton = false;
  valuesForm = this.fb.group({
    questionName: new FormControl("", [Validators.required]),
    controlType: new FormControl("single-line"),
    active: new FormControl(true),
    displayOrder: new FormControl(0, [Validators.required]),
  });

  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private questionService: QuestionsService,
    private dialog: MatDialog,
    public services: ServiceService,
    private renderer: Renderer2,
    private httpClient: HttpClient
  ) {}

  ngOnInit(): void {
    this.reload();
    this.loadTable();
  }
  ngAfterViewInit(): void {
    this.datatableElement.dtInstance.then((dtInstance) => {
      dtInstance.columns().every(function (this: any) {
        const that = this;
        // console.log('DataTable column:', that);
        $("input", this.footer()).on("keyup change", function (event: Event) {
          const inputElement = event.target as HTMLInputElement;
          console.log(inputElement,inputElement.type,that.search(),that.search() !== inputElement.value)
          if (that.search() !== inputElement.value) {
            // console.log('Search value:', inputElement.value);
            let value: string | number= inputElement.value;
            if(inputElement.type === 'number') {
              value = Number(inputElement.value);
            }
            that.search(value).draw();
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
        that.httpClient
          .post<DataTablesResponse>(
            `${this.questionService.API_URL}/records`,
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
          title: "Question",
          data: "text",
        },
        { title: "Display Order", data: "displayOrder" },
        { title: "Control Type", data: "controlType" },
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
  }
  attachEventListeners() {
    const editButtons = document.querySelectorAll(".edit-btn");

    editButtons.forEach((button) => {
      const guid = button.getAttribute("data-guid");
      if (guid) {
        this.renderer.listen(button, "click", () => this.editQuestion(guid));
      }
    });
  }
  editQuestion(guid: string) {
    this.router.navigate(["/questions/edit", guid]);
  }
  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.loading = true;
        this.questionService.getQuestions().subscribe((res: any) => {
          this.loading = false;
          this.questions = res;
          this.showQuestionForm = false;
        });
      } else if (this.action == "edit") {
        const id = param["id"];
        this.selectedQuestionId = id;
        this.loading = true;
        this.questionService.getQuestionDetails(id).subscribe((res: any) => {
          this.question = res;
          this.options = res.options;
          this.loading = false;
          this.showQuestionForm = true;
          this.valuesForm.controls.questionName.setValue(res.text);
          this.valuesForm.controls.controlType.setValue(res.controlType);
          if (res.controlType == "options") {
            this.enableAddButton = true;
          } else {
            this.enableAddButton = false;
          }
          this.valuesForm.controls.active.setValue(res.active);
          this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
        });
      }
    });
  }

  add() {
    this.showQuestionForm = true;
  }
  save() {
    var questionType: any = this.valuesForm.controls.controlType.value;

    var request: IQuestionDataRequest = {
      guid: this.selectedQuestionId,
      text: this.valuesForm.controls.questionName.value ?? undefined,
      controlType: this.valuesForm.controls.controlType.value ?? undefined,
      active: this.valuesForm.controls.active.value ?? false,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,
    };
    this.loading = true;
    this.questionService.saveQuestion(request).subscribe(
      (res: any) => {
        this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });

          this.resQuestionId = res.message.guid;
          if (questionType == "options") {
            this.enableAddButton = true;
            this.router.navigateByUrl(
              `/questionnaire/edit/${res.message.guid}`
            );
          } else {
            // this.router.navigateByUrl(`/questions/list`);
            this.reload();
          }
          // this.router.navigateByUrl(`/customer/edit/${res.message.guid}`);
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
  edit(section: string, id: any) {
    this.router.navigateByUrl(`/questions/edit/${id}`);
  }

  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedQuestionId) {
          this.loading = true;
          this.questionService
            .deleteQuestion(this.selectedQuestionId)
            .subscribe(
              (res: any) => {
                Swal.fire({
                  icon: "success",
                  title: "Successfully deleted",
                  showConfirmButton: true,
                });
                this.loading = false;
                this.resetAll();
              },
              () => {
                Swal.fire({
                  icon: "info",
                  title:
                    "The product can't be deleted. It has associated items.",
                  showConfirmButton: true,
                });
              }
            );
        }
      }
    });
  }

  resetAll() {
    this.selectedQuestionId = undefined;
    this.showQuestionForm = false;
    this.router.navigateByUrl("/questions/list");
  }
  addOptions() {
    // this.reload();
    var questionType: any = this.valuesForm.controls.controlType.value;
    if (questionType != "options") {
      Swal.fire("Please Save Data Before Adding!!");
      return;
    }
    if (this.resQuestionId == undefined) {
      this.resQuestionId = this.selectedQuestionId;
    }
    const dialog = this.dialog.open(AddOptionsComponent, {
      width: "800px",
      maxHeight: "100vh",
      data: { id: this.resQuestionId, type: "answer" },
    });
    dialog.afterClosed().subscribe((res: any) => {
      if (res) {
        // this.reload();
        dialog.close();
      }
    });
  }
}

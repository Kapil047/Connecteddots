import { Attribute, Component,Renderer2,ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionsService } from '../../services/questions.service';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MethodType } from '../../models/auth.model';
import { FormsService } from '../../services/forms.service';
import Swal from 'sweetalert2';
import { IFormDataRequest, IUpdateFormQuestionRequest } from '../../models/forms.model';
import { ServiceService } from "../../services/service.service";
import { DataTablesResponse } from '../../models/datatables-response.model';
import { DataTableDirective } from 'angular-datatables';
@Component({
  selector: "app-forms",
  templateUrl: "./forms.component.html",
  styleUrls: ["./forms.component.css"],
})
export class FormsComponent{
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  loading = true;
  action = "";
  progress: any;
  showForm = false;
  forms: any = [];
  form: any;
  questions: any = [];
  filteredQuestions: any = [];
  error: any;
  selectedFormId: any;
  searchQuery: string = "";
  filterQuery: string = ""; 
  filteredForms: any = [];  

  valuesForm = this.fb.group({
    formName: new FormControl("", [Validators.required]),
    description: new FormControl("", [Validators.required]),
    active: new FormControl(true),
    displayOrder: new FormControl(0, [Validators.required]),
  });

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private formsService: FormsService,
    private questionService:QuestionsService,
    public services: ServiceService,
    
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
        // console.log('Request payload:', dataTablesParameters); // Log the request payload

        that.httpClient.post<DataTablesResponse>(`${this.formsService.API_URL}/records`, dataTablesParameters, {})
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
          title: "Form Name",
          data: 'name',
        },
        { title: "Display Order", data: "displayOrder" },
        { title: "Active", data: "active" },
        {
          title: "Actions",
          data: 'actions', // Add a placeholder data field to avoid validation errors
          render: function (data: any, type: any, row: any) {
            return `
            <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.guid}">Edit</button>&nbsp;&nbsp;&nbsp
            <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer view-form-btn" data-guid="${row.guid}">ViewForm</button>&nbsp;&nbsp;&nbsp
            <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer view-submissions-btn" data-guid="${row.guid}">View Submissions</button>
            `;
          }
        }
      ]
    };
  }
  attachEventListeners() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const viewFormButtons = document.querySelectorAll('.view-form-btn');
    const viewSubmissionsButtons = document.querySelectorAll('.view-submissions-btn');
  
    editButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.editForm(guid));
      }
    });
  
    viewFormButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.view('form', guid));
      }
    });
  
    viewSubmissionsButtons.forEach(button => {
      const guid = button.getAttribute('data-guid');
      if (guid) {
        this.renderer.listen(button, 'click', () => this.view('submissions', guid));
      }
    });
  }
  
  editForm(guid: string) {
    this.router.navigate(['/forms/edit', guid]);
  }

  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.loading = true;
        this.formsService.getForms().subscribe((res: any) => {
          this.loading = false;
          this.forms = res;
          this.filteredForms = res;
          this.showForm = false;
        });
      } else if (this.action == "edit") {
        const id = param["id"];
        this.selectedFormId = id;
        this.loading = true;
        this.formsService.getFormDetails(id).subscribe((res: any) => {
          this.form = res;
          this.loading = false;
          this.showForm = true;
          this.valuesForm.controls.formName.setValue(res.name);
          this.valuesForm.controls.description.setValue(res.description);
          this.valuesForm.controls.active.setValue(res.active);
          this.questionService.getQuestions().subscribe((_categories) => {
            this.questions = _categories;
            this.filteredQuestions = _categories; // Initialize filteredQuestions
            if (this.form.questions.length > 0) {
              this.questions.forEach((element: any) => {
                element.disabled = true;
                element.checked = this.form.questions.some(
                  (x: any) => x.guid == element.guid
                );
                if (element.checked) element.disabled = false;
                this.valuesForm.controls.active.setValue(res.active);
          this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
              }
            );
            }
          });
        });
      }
    });
  }


  
  
  filterQuestions() {
    this.filteredQuestions = this.questions.filter((question: any) =>
      question.text.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  
  clearSearch() {
    this.searchQuery = "";
    this.filterQuestions();
  }
  toggleChecked(role: any) {
    if (this.selectedFormId) {
      var request: IUpdateFormQuestionRequest = {
        action: role.checked ? MethodType.insert : MethodType.delete,
        questionGuid: role.guid,
        formGuid: this.selectedFormId,
      };
      this.loading = true;
      this.formsService.mapFormQuestion(request).subscribe((res) => {
        this.loading = false;
        this.reload();
      });
    }
  }
  add() {
    this.showForm = true;
  }
  save() {
    var request: IFormDataRequest = {
      guid: this.selectedFormId,
      name: this.valuesForm.controls.formName.value ?? undefined,
      description: this.valuesForm.controls.description.value ?? undefined,
      active: this.valuesForm.controls.active.value ?? false,
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 0,

    };
    this.loading = true;
    this.formsService.saveForm(request).subscribe(
      (res: any) => {
        this.loading = false;
        if (res.result) {
          Swal.fire({
            icon: "success",
            title: "Successfully Saved",
            showConfirmButton: true,
            confirmButtonColor: "#81C784",
          });
          this.router.navigateByUrl(`/forms/list`);
          this.reload();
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
    this.router.navigateByUrl(`/forms/edit/${id}`);
  }
  view(section: string, id: any){
    
    // this.router.navigateByUrl(`/view/view/${id}`,);
    if(section == 'form'){
      this.router.navigate([]).then((result) => {
        window.open(`/view/view/${id}`, '_blank');
      })
    }
    else{
this.router.navigateByUrl(`/submissions/${id}`)
    }
    

  }

  resetAll() {
    this.selectedFormId = undefined;
    this.showForm = false;
    this.router.navigateByUrl("/forms/list");
  }
  clearFilter() {
    this.filterQuery = "";
    this.filteredForms = this.forms;
  }

  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedFormId) {
          this.loading = true;
          this.formsService.deleteForm(this.selectedFormId).subscribe(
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
                title: "The product can't be deleted. It has associated items.",
                showConfirmButton: true,
              });
            }
          );
        }
      }
    });
  }
}


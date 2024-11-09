import { CommonModule } from '@angular/common';
import { Component,ViewChild } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { removespecialcharacters } from '../../utils';
import { TopicService } from '../../services/topic.service';
import { ITopicRequest } from '../../models/topic.model';
import { ServiceService } from "../../services/service.service";
import { HttpClient } from '@angular/common/http';
import { DataTablesResponse } from '../../models/datatables-response.model';
import { Renderer2 } from '@angular/core';
@Component({
  selector: 'app-topic',
  templateUrl: './topic.component.html',
  styleUrl: './topic.component.scss'
})
export class TopicComponent {
  loading = true;
  action='';
  showtopicForm = false;
  topics: any = [];
  topic:any
  selectedtopicId: number | undefined;
  
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: any = {};
  valuesForm = this.fb.group({
    title: new FormControl("", [Validators.required]),
    systemName: new FormControl(""),
    published: new FormControl(true, [Validators.required]),
    includeInSitemap: new FormControl(false),
    includeInTopMenu: new FormControl(false),
    includeInFooterColumn1: new FormControl(false),
    includeInFooterColumn2: new FormControl(false),
    includeInFooterColumn3: new FormControl(false),
    displayOrder: new FormControl(1),
    isPasswordProtected: new FormControl(false),
    password: new FormControl(""),
    body: new FormControl("", [Validators.required]),
    metaDescription: new FormControl(),
    metaKeywords: new FormControl(),
    metaTitle: new FormControl(),
    slug: new FormControl("",[Validators.required]),
    toggleHTMLCode:new FormControl(false)
    
  });
  constructor(private fb:FormBuilder, private route:ActivatedRoute,
    private router:Router,
    public services: ServiceService,
    private topicService:TopicService,
  private httpClient:HttpClient,
private renderer:Renderer2) { }

  ngOnInit(): void {
    this.reload();
    this.loadTable();
  }
  
  reload() {
    this.route.params.subscribe((param: any) => {
      this.action = param["action"];
      if (this.action == "list") {
        this.loading = true;
        this.topicService.getTopics().subscribe((res: any) => {
          this.loading = false;
          this.topics = res;
        });
      } else if (this.action == "edit") {
        const id = param["id"];
        this.selectedtopicId = id;
        this.loading = true;
        this.topicService.getTopicDetails(id).subscribe((res: any) => {
          this.topic = res
          this.loading = false;
          this.showtopicForm = true;
          // debugger
          this.valuesForm.controls.title.setValue(res.title);
          this.valuesForm.controls.body.setValue(this.topic.body);
          this.valuesForm.controls.includeInFooterColumn1.setValue(res.includeInFooterColumn1);
          this.valuesForm.controls.includeInFooterColumn2.setValue(res.includeInFooterColumn2);
          this.valuesForm.controls.includeInFooterColumn3.setValue(res.includeInFooterColumn3);
          this.valuesForm.controls.includeInSitemap.setValue(res.includeInSitemap);
          this.valuesForm.controls.includeInTopMenu.setValue(res.includeInTopMenu);
          this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
          this.valuesForm.controls.body.setValue(this.topic.body);
          this.valuesForm.controls.isPasswordProtected.setValue(res.isPasswordProtected);
          this.valuesForm.controls.metaDescription.setValue(res.metaDescription);
          this.valuesForm.controls.metaTitle.setValue(res.metaTitle);
          this.valuesForm.controls.metaKeywords.setValue(res.metaKeywords);
          this.valuesForm.controls.password.setValue(res.password);
          this.valuesForm.controls.published.setValue(res.published);
          this.valuesForm.controls.systemName.setValue(res.systemName);
          this.valuesForm.controls.displayOrder.setValue(res.displayOrder);
          this.valuesForm.controls.slug.setValue(res.slug);
        });
      }
    });
  }
  loadTable() {
    const that = this;
    this.dtOptions = {
      serverSide: true,
      ajax: (dataTablesParameters: any, callback: any) => {

        that.httpClient.post<DataTablesResponse>(`${this.topicService.APIUrl}/records`, dataTablesParameters, {})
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
          title: "Title",
          data: 'title'
        },
        { title: "Published", data: "published" },
        { title: "Include in top menu", data: "includeInTopMenu" },
        { title: "Include in footer (column 1)", data: "includeInFooterColumn1" },
        { title: "Include in footer (column 2)", data: "includeInFooterColumn2" },
        { title: "Include in footer (column 3)", data: "includeInFooterColumn3" },
        { title: "Display Order	", data: "displayOrder" },
        {
          title: "Actions",
          data: 'actions', // Add a placeholder data field to avoid validation errors
          render: function (data: any, type: any, row: any) {
            return `
             <button class="text-indigo-600 hover:text-indigo-900 cursor-pointer edit-btn" data-guid="${row.id}">Edit</button>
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
        this.renderer.listen(button, 'click', () => this.editTopic(guid));
      }
    });

    // deleteButtons.forEach(button => {
    //   const guid = button.getAttribute('data-guid');
    //   if (guid) {
    //     this.renderer.listen(button, 'click', () => this.deleteCustomer(guid));
    //   }
    // });
  }
  ngAfterViewInit(): void {
    this.datatableElement.dtInstance.then(dtInstance => {
      dtInstance.columns().every(function (this:any) {
        const that = this;
        // console.log('DataTable column:', that); 
        $('input', this.footer()).on('keyup change', function (event: Event) {
          const inputElement = event.target as HTMLInputElement;
          if (that.search() !== inputElement.value) {
            // console.log('Search value:', inputElement.value);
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

      //   athis.router.navigateByUrl("/user/edit/" + row.guid);
      // });
    });
  }
  editTopic(guid: string) {
    this.router.navigate(['/topic/edit', guid]);
  }

  add() {
    this.showtopicForm = true;
  }
  edit(id: any) {
  
      this.router.navigateByUrl(`/topic/edit/${id}`);
   
  }

  delete() {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.selectedtopicId) {
          this.loading = true;
          this.topicService.deleteTopic(this.selectedtopicId).subscribe(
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

  save() {
    var request: ITopicRequest = {
      id: this.selectedtopicId,
      published: this.valuesForm.controls.published.value ?? false,
      body: this.valuesForm.controls.body.value??"",
      displayOrder: this.valuesForm.controls.displayOrder.value ?? 1,
      password: this.valuesForm.controls.password.value ?? undefined,
      isPasswordProtected: this.valuesForm.controls.isPasswordProtected.value ?? false,
      includeInFooterColumn1: this.valuesForm.controls.includeInFooterColumn1.value ?? false,
      includeInFooterColumn2: this.valuesForm.controls.includeInFooterColumn2.value ?? false,
      includeInFooterColumn3: this.valuesForm.controls.includeInFooterColumn3.value ?? false,
      includeInSitemap: this.valuesForm.controls.includeInSitemap.value ?? false,
      includeInTopMenu: this.valuesForm.controls.includeInTopMenu.value ?? false,
      metaDescription: this.valuesForm.controls.metaDescription.value ,
      metaKeywords: this.valuesForm.controls.metaDescription.value,
      metaTitle: this.valuesForm.controls.metaDescription.value,
      slug: this.valuesForm.controls.slug.value??"",
      systemName: this.valuesForm.controls.systemName.value??"",
      title: this.valuesForm.controls.title.value??"",
    };
    // debugger
    this.loading = true;
    this.topicService.saveTopic(request).subscribe((res: any) => {
      this.loading = false;
      Swal.fire({
        icon: "success",
        title: "Successfully saved",
        showConfirmButton: true,
        confirmButtonColor: '#81C784'
      });
      this.reload();
    });
  }
  resetAll() {
    this.selectedtopicId = undefined;
    this.showtopicForm = false;
    this.router.navigateByUrl("/topic/list");
    this.valuesForm.reset();
  }
  changeName(event: any) {
    var slug = removespecialcharacters(event.target.value);
    this.valuesForm.controls.slug.setValue(slug);
  }
}

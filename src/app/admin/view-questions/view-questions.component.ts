import { Component } from "@angular/core";

import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { CustomerService } from "../../services/customer.service";
import { ActivatedRoute, Router } from "@angular/router";
import { FormsService } from "../../services/forms.service";
import { FileService } from "../../services/file.service";
import Swal from "sweetalert2";
import { HttpEventType } from "@angular/common/http";
@Component({
  selector: "app-view-questions",
  templateUrl: "./view-questions.component.html",
  styleUrl: "./view-questions.component.css",
})
export class ViewQuestionsComponent {
  formData: any[] = [];
  isSubmissions: boolean = false;
  loading = true;
  progress:any;
  uploadedFile:any=''
  valuesForm: FormGroup = this.fb.group({
    loanFormArray: this.fb.array([]),
  });
  customerDetails:any=[]
  questionCounter: number = 0;
  questionCtrl: any;
  constructor(
    private route: ActivatedRoute,
    private formService: FormsService,
    private fileService: FileService,
    private fb: FormBuilder,
    private customerService:CustomerService
  ) {}
  ngOnInit() {
    this.route.params.subscribe((param: any) => {
      const action = param["action"];
      if (action === "view") {
        const id = param["id"];
        this.formService.getFormDetails(id).subscribe((res: any) => {
          this.formData = res.questions;
          this.buildForm();
          this.addMore();
        });
      }
      else if(action == 'submissions'){
        this.isSubmissions=true
        this.route.queryParams.subscribe((queryParam: any) => {
          const customerGuid = queryParam["customerGuid"];
        const id = param["id"];
          this.formService.getFormDetails(id).subscribe((res:any)=>{
          this.formData=res.questions
          this.buildForm();
          this.populateFormWithCustomerDetails(res, customerGuid);
          })
        })
      }
    });
  }
  populateFormWithCustomerDetails(details: any, customerGuid: string) {
    const customerResponses = details.formResponses.filter((response: any) => response.customerGuid === customerGuid);
  
    if (customerResponses.length > 0) {
      this.loanForms.clear();
  
      customerResponses.forEach((customerResponse: any) => {
        const responses = customerResponse.response;
  
        const formGroup = this.buildForm();
        formGroup.patchValue({
          applicantType: customerResponse.remarks,
          questions: this.formData.map((question: any, index: number) => {
            let selectedValue = responses[index] ? responses[index].response : "";
            let options = [];
            // let fileUrl = '';
  
            if (question.controlType === 'options') {
              options = question.options.map((option: any) => ({
                ...option,
                selected: option.id === Number(selectedValue)
              }));
            } else if (question.controlType === 'upload') {
              question.fileUrl = selectedValue; 
            }
            return {
              guid: question.guid,
              question: question.text,
              type: question.controlType,
              selectedValue: selectedValue,
              options: options,
              fileUrl: question.fileUrl
            };
          })
        });
  
        this.loanForms.push(formGroup);
      });
      // console.log('Loan Forms:', JSON.stringify(this.loanForms.value));
    }
  }
  
  
  
  loadFormData() {
    this.route.params.subscribe((param: any) => {
      const action = param["action"];
      if (action === "view") {
        const id = param["id"];
        this.formService.getFormDetails(id).subscribe((res: any) => {
          this.formData = res.questions;
          this.buildForm();
        });
      }
    });
  }
  get loanForms(): FormArray {
    return this.valuesForm.controls["loanFormArray"] as FormArray;
  }
  getQuestions(questions: any): FormArray {
    return questions.controls.questions as FormArray;
  }
  public uploadFile = (files: any, index: number,j:number)=> {
    // ;
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append('file', fileToUpload, fileToUpload.name);
    this.fileService.UploadFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          var file = event.body;
                this.uploadedFile=file
                this.loanForms.controls[index].get('selectedValue')?.setValue(file.url);
                const formArray = this.loanForms.at(index)?.get('questions') as FormArray;
                formArray.controls[j].get('selectedValue')?.setValue(this.uploadedFile.url)
      
          if (file.fileName == null || file.url == null) {
            this.loading = false;
            Swal.fire('Oops !!', 'not uploaded.', 'error');
          } else
           {
          }
        }
      },
      (error) => {
        
        Swal.fire(
          'Oops !!',
          'There is some problem with the file you are trying to upload.',
          'error'
        );
      },
      () => {
        // this.refreshAttachments();
      }
    );
  };
  buildForm(): FormGroup {
    const questionsArray = this.fb.array([]);
    this.formData.forEach((question: any) => {
      const questionGroup: any = this.fb.group({
        options: [question.options],
        guid: [question.guid],
        question: [question.text],
        type: [question.controlType],
        selectedValue: [""],
      });
      questionsArray.push(questionGroup);
    });

    return this.fb.group({
      applicantType: new FormControl("", [Validators.required]),
      questions: questionsArray,
    });
  }

  addMore() {
    const formGroup = this.buildForm();
    this.loanForms.push(formGroup);
    this.uploadedFile = [];
  }
  getSelectedOptionText(selectedValue: string): string {
    const options = this.questionCtrl.get('options')?.value || [];
    const selectedOption = options.find((option: { id: string; }) => option.id === selectedValue);
    return selectedOption ? selectedOption.text : '';
  }
  

  onSubmit() {
    if (this.valuesForm.valid) {
      console.log(
        this.loanForms.controls.map((form: any) => {
          return {
            applicantType: form.controls["applicantType"].value,
            submissions: form.controls["questions"].value.map(
              (submission: any) => {
                return {
                  questionGuid: submission.guid,
                  selectedValue: submission.selectedValue,
                };
              }
            ),
          };
        })
      );
    
      
    } else {
      //show sweet alert

      console.log("Form is invalid");
    }
  }
}

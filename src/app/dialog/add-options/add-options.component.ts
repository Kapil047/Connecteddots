import { Component,Inject } from '@angular/core';
import { MatDialog,MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionsService } from '../../services/questions.service';
import Swal from 'sweetalert2';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  _closeDialogVia,
} from '@angular/material/dialog';
import { IAnswerRequest, IOptionRequest } from '../../models/question.model';

@Component({
  selector: 'app-add-options',
  templateUrl: './add-options.component.html',
  styleUrl: './add-options.component.css'
})
export class AddOptionsComponent {
  AnswerForm= this.fb.group({
    text: new FormControl('', [Validators.required]),
    iscorrect: new FormControl(false),
  });
  loading:boolean = false
  constructor(
    public matdialogRef: MatDialogRef<AddOptionsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private questionService :QuestionsService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.loadOptions();
  }
  ngOnInit(): void {
    this.loadOptions();
  }
  loadOptions(){
  }
  resetAll(){
    this.matdialogRef.close();
  }
  saveAnswer(){
  var request: IOptionRequest = {
    text: this.AnswerForm.controls.text.value ?? undefined,
    questionGuid:this.data.id
  };
  this.loading = true;
  // debugger;

  this.questionService.saveOptions(request).subscribe((res: any) => {
    this.loading = false;
    Swal.fire({
      icon: 'success',
      title: 'Successfully saved',
      showConfirmButton: true,
    });
    this.matdialogRef.close({res});
    
  })
  }
}

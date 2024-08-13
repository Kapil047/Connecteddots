import { Component ,Inject} from '@angular/core';
import Swal from 'sweetalert2';
import { FileService } from '../../services/file.service';
import { IUploadUsingLinkRequest } from '../../models/file.model';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog,MatDialogRef } from '@angular/material/dialog';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  _closeDialogVia,
} from '@angular/material/dialog';
@Component({
  selector: 'app-upload-using-link',
  templateUrl: './upload-using-link.component.html',
  styleUrl: './upload-using-link.component.css'
})
export class UploadUsingLinkComponent {
loading:boolean = false
url:any
uploadForm = this.fb.group({
  url: new FormControl('', [Validators.required]),
  fileName: new FormControl(''),
  extension:new FormControl(''),

});
constructor(
  public matdialogRef: MatDialogRef<UploadUsingLinkComponent>,
  @Inject(MAT_DIALOG_DATA) public data: any,
  private fb: FormBuilder,
  private fileService:FileService
) {}
ngOnInit(): void {
}
valuechange(event: any){  
  this.url = event.target.value
  this.uploadForm.controls.fileName.setValue( this.url?.substring(this.url.lastIndexOf('/') + 1))
}
close(){
  this.matdialogRef.close()
}
save(){
   if (this.uploadForm.controls.fileName.value == "" || this.uploadForm.controls.url.value == ""
     || this.uploadForm.controls.extension.value == ""
   ) {
    this.loading = false;
    Swal.fire('Oops !!', 'Please Fill The fields', 'error');
  } else {
    let data:IUploadUsingLinkRequest = {
      blobUrl: this.uploadForm.controls.url.value,
      entityGuid: this.data?.guid,
      entityName: this.data?.entityName,
      filename: this.uploadForm.controls.fileName.value,
      extension : this.uploadForm.controls.extension.value 
  
    }
    this.loading = true;
    this.fileService
    .AddDownload(data)
    .subscribe((res: any) => {
      if(res){
        this.loading=false
        Swal.fire('file uploaded successfully.');
        this.matdialogRef.close(res);
      }
    
    });
   
  }
}
 
}

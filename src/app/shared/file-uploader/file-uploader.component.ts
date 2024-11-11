import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { ServiceService } from "../../services/service.service";
import { HttpEventType } from "@angular/common/http";
import { IImageUploadRequest } from "../../models/product.model";
import Swal from "sweetalert2";

@Component({
  selector: "app-file-uploader",
  templateUrl: "./file-uploader.component.html",
  styleUrl: "./file-uploader.component.css",
})
export class FileUploaderComponent {
  constructor(private dialogref: MatDialogRef<FileUploaderComponent>, private services:ServiceService) {}
  selectedFiles: any = [];
  isDragging: boolean = false;

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;

    if (event.dataTransfer) {
      const files = Array.from(event.dataTransfer.files);
      this.addFiles(files);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const files = Array.from(input.files);
      this.addFiles(files);
    }
  }

  addFiles(files: File[]) {
    for (let file of files) {
      if (!this.selectedFiles.find((f:any) => f.name === file.name)) {
        this.selectedFiles.push(file);
      }
    }
  }

  removeFile(file: File) {
    this.selectedFiles = this.selectedFiles.filter((f:any) => f !== file);
  }
  saveProcess() {
    this.dialogref.close(this.selectedFiles);
  }
progress:any=0
  public uploadFile = (files: any, type: string) => {
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append('file', fileToUpload, fileToUpload.name);

    var reader = new FileReader();
    reader.readAsDataURL(fileToUpload)
    reader.onload = () => {
      this.selectedFiles.push( reader.result)

    }

    this.services.UploadBlobFile(formData).subscribe(
      (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          let image = event.body;

        }
      },
      (error) => {
        Swal.fire(
          "Oops !!",
          "There is some problem with the file you are trying to upload.",
          "error"
        );
      }
    );
  };
}

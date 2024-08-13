import { Component ,Output} from '@angular/core';
import Swal from 'sweetalert2';
import moment from 'moment';
import { EventEmitter } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { ServiceService } from '../../services/service.service';
@Component({
  selector: 'app-all-settings',
  templateUrl: './all-settings.component.html',
  styleUrl: './all-settings.component.css'
})
export class AllSettingsComponent {

  progress:any;
  faviconurl:any
  logourl!:string;

  @Output() public onUploadFinished = new EventEmitter();
  constructor(public services:ServiceService){}
  async ngOnInit(){
    this.logourl =   this.services.logo()
    this.faviconurl=  this.services.favicon()
    // console.log(",this.logo",this.logourl)

  }
  save(section:any) {
    if (section == "logoUrl") {
      localStorage.removeItem('logo')
      localStorage.setItem(
        "logo",
        JSON.stringify({
          item: this.logourl,
          expiry: moment().add('hours', 12).toDate(),
        })
      );
      this.services.saveConfiguration("logo",this.logourl).subscribe();

      Swal.fire("Success", "", "success");
    } 
    else if (section == "favicon") {
      localStorage.removeItem('logo')
      localStorage.setItem(
        "favicon",
        JSON.stringify({
          item: this.faviconurl,
          expiry: moment().add('hours', 12).toDate(),
        })
      );
      this.services.saveConfiguration("favicon",this.faviconurl).subscribe();

      Swal.fire("Success", "", "success");
    }
  }
  public uploadFile = (files:any, type:any) => {
    // debugger
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    formData.append("file", fileToUpload, fileToUpload.name);

    this.services.UploadBlobFile(formData).subscribe(
      (event: any) => {
        // debugger
        if (event.type === HttpEventType.UploadProgress) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          var image = event.body;
          if (type == "logo") this.logourl = image.url;
          else if (type == "favicon") this.faviconurl = image.url;
          this.onUploadFinished.emit(event.body);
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

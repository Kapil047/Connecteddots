import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import Swal from 'sweetalert2';
import { SettingsService } from '../services/settings.service';

export interface CityDialogData {
  cities: any;
}

@Component({
  selector: 'app-viewcities',
  templateUrl: './viewcities.component.html',
  styleUrls: ['./viewcities.component.css']
})
export class ViewcitiesComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: CityDialogData,
    private dialogref: MatDialogRef<ViewcitiesComponent>,
    private settingsService: SettingsService,
  ) {}

  closeDialog() {
    this.dialogref.close();
  }
  delete(id: any) {
    Swal.fire({
      title: "Do you want to delete?",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        if (id) {
          this.settingsService.deleteCity(id).subscribe(
            (res: any) => {
              Swal.fire({
                icon: "success",
                title: "Successfully deleted",
                showConfirmButton: true,
              });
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

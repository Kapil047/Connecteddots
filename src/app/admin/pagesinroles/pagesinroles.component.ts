import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import Swal from 'sweetalert2';
import { ServiceService } from '../../services/service.service';
import { UserService } from '../../services/user.service';
import { SettingsService } from '../../services/settings.service';
import { IAddPageinRole } from '../../models/settings.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-pagesinroles',
  templateUrl: './pagesinroles.component.html',
  styleUrl: './pagesinroles.component.scss',
})
export class PagesinrolesComponent {
  pages: any = [];
  roles: any = [];
  selectedRoleId: number | undefined;
  loading = false;
  constructor(
    private services: ServiceService,
    private authService: AuthService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.reload();
  }
  reload() {
    this.loading = true;
    this.settingsService.getSitePages().subscribe((res) => {
      this.loading = false;
      this.pages = res;
      this.loading = true;
      this.authService.getUserRoles().subscribe((res) => {
        this.loading = false;
        this.roles = res;
      });
      this.pages.forEach((element: any) => {
        element.checked = false;
      });
    });
  }
  chooseRole(item: any) {
    this.selectedRoleId = item.id;
    this.pages.forEach((element: any) => {
      element.checked = false;
    });
    item.pages.forEach((element: any) => {
      if (this.pages.find((p: any) => p.id == element.pageId)) {
        this.pages.find((p: any) => p.id == element.pageId).checked = true;
      }
    });
  }
  save() {
    // debugger
    if (this.selectedRoleId) {
      this.loading = true;
      var request: IAddPageinRole = {
        roleId: this.selectedRoleId,
        pagesId: this.pages.filter((r: any) => r.checked).map((r: any) => r.id),
      };
      this.settingsService.addPageinRole(request).subscribe(() => {
        this.reload();
        this.loading = false;
        Swal.fire({
          icon: 'success',
          title: 'Successfully saved',
          showConfirmButton: true,
        });
      });
    }
  }
  selectAllPages(event: any) {
    this.pages.forEach((element: any) => {
      element.checked = event.target.checked;
    });
  }
}

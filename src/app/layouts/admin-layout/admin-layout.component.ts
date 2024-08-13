import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterModule, SidebarComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  showMenu=false
  constructor(private authService: AuthService, private router: Router) {
    var token = localStorage.getItem('userToken');
    if (token)
      this.authService.ifTokenValid({ token: token, type: 0 }).subscribe(
        (res) => {
          if (!res) {
            localStorage.removeItem("userToken")
            this.router.navigateByUrl('/login');
          }
        },
        () => {
            localStorage.removeItem("userToken")
            this.router.navigateByUrl('/login');
        }
      );
  }
  toggleMenu(item:boolean)
  {
    this.showMenu = !item
  }
}

import { Component, inject } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AuthService } from "../auth/auth.service";

@Component({
  selector: 'app-layout',
  templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.scss'],
  standalone: true,
  imports: [
    RouterModule
  ]
})

export class AppLayoutComponent {

  searchVisible = false;
  userMenuOpen = false;

  balanceMXC = 120;

  private authService = inject(AuthService);

  toggleSearch(): void {
    this.searchVisible = !this.searchVisible;
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  logout(): void {
    this.authService.logout();
  }
}
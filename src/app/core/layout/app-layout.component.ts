import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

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

  toggleSearch(): void {
    this.searchVisible = !this.searchVisible;
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  logout(): void {
    // TODO: integrar com AuthService
    console.log('Logout');
  }
}
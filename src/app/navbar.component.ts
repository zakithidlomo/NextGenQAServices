import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  mobileOpen = false;

  constructor(public auth: AuthService, private router: Router) 
  {
  }

  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
  }


  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/');
    this.mobileOpen = false;
  }
}

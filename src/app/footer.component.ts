import { Component } from '@angular/core';
import { AuthService } from './core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  year = new Date().getFullYear();

   mobileOpen = false;
  
    constructor(public auth: AuthService, private router: Router) 
    {
    }

  expanded = false;
  shortDisclaimer =
    `The Site does not offer professional or definitively accurate advice. The information and
     opinions are for educational purposes and should not replace professional advice.`;
  longDisclaimer =
    `The Site does not offer professional or definitively accurate advice or opinions regarding products or services.
     The information and opinions provided are for entertainment and educational purposes only and should not replace
     professional advice. Therefore, before making any decisions based on your scores, we recommend consulting with
     appropriate professionals. We do not provide any professional or definitively accurate advice on products or
     services. ANY USE OR RELIANCE ON INFORMATION FOUND ON THE SITE IS AT YOUR OWN RISK.`;

  toggleDisclaimer() {
    this.expanded = !this.expanded;
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/');
    this.mobileOpen = false;
  }
}

import { Component } from '@angular/core';
import { DataNavbar } from '@core/models/components/navbar/data-navbar.model';
import { NavbarComponent } from '@shared/components/navbar-component/navbar-component';
import { FooterComponent } from '@shared/components/footer-component/footer-component';
import { RouterOutlet } from '@angular/router';
import { DataFooter } from '@core/models/components/footer/data-footer.model';

@Component({
  selector: 'public-layout',
  imports: [NavbarComponent, FooterComponent, RouterOutlet],
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  dataNavbar: DataNavbar[] = [
    {
      id: 1,
      label: 'Home',
      url: '/home',
    },
    {
      id: 2,
      label: 'Login',
      url: 'security/login',
    },
    {
      id: 3,
      label: 'Register',
      url: 'security/register',
    },
  ];

  dataFooter: DataFooter[] = [
    {
      id: 1,
      label: 'Acerca de',
      url: '',
    },
    {
      id: 2,
      label: 'Ayuda',
      url: '',
    },
    {
      id: 3,
      label: 'Términos',
      url: '',
    },
    {
      id: 4,
      label: 'Contacto',
      url: '',
    },
  ];
}

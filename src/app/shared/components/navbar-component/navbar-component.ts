import { Component, input, output } from '@angular/core';
import { DataNavbar } from '@core/models/components/navbar/data-navbar.model';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'navbar-component',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-component.html',
})
export class NavbarComponent {
  datas = input.required<DataNavbar[]>();
  logout = output<void>();
}

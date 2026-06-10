import { Component, input } from '@angular/core';
import { DataFooter } from '@core/models/components/footer/data-footer.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'footer-component',
  imports: [RouterLink],
  templateUrl: './footer-component.html',
})
export class FooterComponent {
  datas = input.required<DataFooter[]>();
}

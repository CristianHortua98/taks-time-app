import { Component, input } from '@angular/core';
import { Rate } from '../../interfaces/rate.interface';

@Component({
  selector: 'rates-table',
  imports: [],
  templateUrl: './table-rates.component.html',
})
export class TableRatesComponent {

  rates = input.required<Rate[]>();

}

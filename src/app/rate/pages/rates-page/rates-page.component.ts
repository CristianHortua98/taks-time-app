import { Component, inject } from '@angular/core';
import { RateService } from '../../services/rate.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { TableRatesComponent } from "../../components/table-rates/table-rates.component";

@Component({
  selector: 'app-rates-page',
  imports: [TableRatesComponent],
  templateUrl: './rates-page.component.html',
})
export class RatesPageComponent {

  rateService = inject(RateService);

  ratesResource = rxResource({
    request: () => ({}),
    loader: ({request}) => {
      return this.rateService.listRates()
    }
  })

}

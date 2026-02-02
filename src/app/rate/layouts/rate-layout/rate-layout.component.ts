import { Component } from '@angular/core';
import { MenuComponent } from "../../../shared/components/menu/menu.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-rate-layout',
  imports: [MenuComponent, RouterModule],
  templateUrl: './rate-layout.component.html',
})
export class RateLayoutComponent {

}

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuComponent } from "../../../shared/components/menu/menu.component";

@Component({
  selector: 'app-user-layout-component',
  imports: [RouterModule, MenuComponent],
  templateUrl: './user-layout-component.html',
})
export class UserLayoutComponent {

}

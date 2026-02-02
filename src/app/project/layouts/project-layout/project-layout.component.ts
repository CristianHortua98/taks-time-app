import { Component } from '@angular/core';
import { MenuComponent } from "../../../shared/components/menu/menu.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-layout',
  imports: [MenuComponent, RouterModule],
  templateUrl: './project-layout.component.html',
})
export class ProjectLayoutComponent {

}

import { Component, input } from '@angular/core';
import { Project } from '../../interfaces/project.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'card-project',
  imports: [RouterLink],
  templateUrl: './card-project.component.html',
})
export class CardProjectComponent {

  project = input.required<Project>();

}

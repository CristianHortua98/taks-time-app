import { Component, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { CardProjectComponent } from "../../components/card-project/card-project.component";

@Component({
  selector: 'app-projects-page',
  imports: [CardProjectComponent],
  templateUrl: './projects-page.component.html',
})
export class ProjectsPageComponent {

  projectService = inject(ProjectService);

  projectsResource = rxResource({
    request: () => ({}),
    loader: ({request}) => {
      return this.projectService.listProjects()
    }
  })

}

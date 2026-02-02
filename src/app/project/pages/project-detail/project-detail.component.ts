import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../interfaces/project.interface';
import { ProjectResponse } from '../../interfaces/project-response.interface';
import { ListTasksComponent } from "../../../task/components/list-tasks/list-tasks.component";
import { ProjectUsersService } from '../../../project-users/services/project-users.service';

@Component({
  selector: 'app-project-detail',
  imports: [ListTasksComponent],
  templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent implements OnInit{
  
  activatedRoute = inject(ActivatedRoute);
  projectService = inject(ProjectService);
  projectUsersService = inject(ProjectUsersService);

  projectSelected = signal<ProjectResponse>(null);
  projectId = signal<number|string>(null);

  ngOnInit(): void{
    this.activatedRoute.params.subscribe(({id}) => {
      this.loadProject(id);
      this.projectId.set(id);
    })
  }

  loadProject(id: number){

    if(isNaN(Number(id))){
      return;
    }

    this.projectService.projectById(id).subscribe({
      next: (resp) => {
        this.projectSelected.set(resp);
      }
    })

  }

}

import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { UserDetailProjects } from '../../interfaces/user-detail-projects.interface';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'user-report-page',
  imports: [],
  templateUrl: './user-report-page.component.html',
})
export class UserReportPageComponent {

  activatedRoute = inject(ActivatedRoute);
  userService = inject(UserService);

  userDetail = signal<UserDetailProjects>(null);
  userId = signal<number|string>(null);

  ngOnInit(): void{
    this.activatedRoute.params.subscribe(({id}) => {
      this.loadUserDetail(id);
      this.userId.set(id);
    })
  }

  loadUserDetail(id: number){

    if(isNaN(Number(id))){
      return;
    }

    this.userService.userDetailRpojects(id).subscribe({
      next: (resp) => {
        this.userDetail.set(resp);
      }
    })

  }

}

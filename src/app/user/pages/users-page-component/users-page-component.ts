import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { JsonPipe } from '@angular/common';
import { TableUsersComponent } from "../../components/table-users/table-users.component";

@Component({
  selector: 'app-users-page-component',
  imports: [TableUsersComponent],
  templateUrl: './users-page-component.html',
})
export class UsersPageComponent {

  userService = inject(UserService);

  usersResource = rxResource({
    request: () => ({}),
    loader: ({request}) => {
      return this.userService.listUsers()
    }
  })

}

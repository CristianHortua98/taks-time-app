import { Component, input } from '@angular/core';
import { User } from '../../interfaces/user.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'users-table',
  imports: [RouterLink],
  templateUrl: './table-users.component.html',
})
export class TableUsersComponent{

  users = input.required<User[]>();

}

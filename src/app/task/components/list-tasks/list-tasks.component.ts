import { Component, input, OnInit } from '@angular/core';
import { Task } from '../../interfaces/task.interface';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'tasks-list',
  imports: [],
  templateUrl: './list-tasks.component.html',
})
export class ListTasksComponent{

  tasks = input.required<Task[]>();
  
}

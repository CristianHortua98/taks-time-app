import { ProjectUsers } from "../../project-users/interfaces/project-users.interface";
import { Rate } from "../../rate/interfaces/rate.interface";
import { Task } from "../../task/interfaces/task.interface";

export interface UserDetailProjects {

    id: number;
    fullname: string;
    email: string;
    created_at: Date;
    is_active: number;
    userProjects: ProjectUsers[];
    tasks: Task[];
    rates: Rate[];

}
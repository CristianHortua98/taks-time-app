import { ProjectUsers } from "../../project-users/interfaces/project-users.interface";
import { Task } from "../../task/interfaces/task.interface";

export interface ProjectResponse {

    id: number;
    name: string;
    description: string;
    created_at: Date;
    is_active: number;
    tasks: Task[];
    userProjects: ProjectUsers[];

}
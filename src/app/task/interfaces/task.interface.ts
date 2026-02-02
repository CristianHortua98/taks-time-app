import { Project } from "../../project/interfaces/project.interface";
import { User } from "../../user/interfaces/user.interface";

export interface Task {

    id: number;
    description: string;
    status: string;
    create_at: Date;
    update_at: Date;
    is_active: number;
    project: Project;
    user_assigned: User;
}
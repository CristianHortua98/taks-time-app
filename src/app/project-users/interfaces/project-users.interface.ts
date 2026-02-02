import { Project } from "../../project/interfaces/project.interface";
import { Rate } from "../../rate/interfaces/rate.interface";
import { User } from "../../user/interfaces/user.interface";

export interface ProjectUsers{

    id: number;
    user: User;
    project: Project;
    rate: Rate;

}
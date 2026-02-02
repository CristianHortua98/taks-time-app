import { User } from "./user.interface";

export interface ListUsersResponse {

    count: number;
    users: User[];

}
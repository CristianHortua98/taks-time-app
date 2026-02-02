import { Rate } from "../../rate/interfaces/rate.interface";

export interface User {

    id: number;
    fullname: string;
    email: string;
    create_at: Date;
    is_active: number;
    rates: Rate[];

}
import { User } from "../../user/interfaces/user.interface";


export interface Rate {

    id: number;
    id_user: User;
    description: string;
    price: number;
    created_at: Date;
    is_active: number;

}
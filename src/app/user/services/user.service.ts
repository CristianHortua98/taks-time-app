import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ListUsersResponse } from "../interfaces/list-users-response.interface";
import { UserDetailProjects } from "../interfaces/user-detail-projects.interface";

const baseUrl = environment.baseUrl;

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private http = inject(HttpClient);


    listUsers(): Observable<ListUsersResponse>{
        return this.http.get<ListUsersResponse>(`${baseUrl}/users`);
    }

    userDetailRpojects(idUser: number): Observable<UserDetailProjects>{
        return this.http.get<UserDetailProjects>(`${baseUrl}/users/${idUser}`);
    }


}
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProjectUsers } from "../interfaces/project-users.interface";

const baseUrl = environment.baseUrl;

@Injectable({
    providedIn: 'root'
})
export class ProjectUsersService {

    private http = inject(HttpClient);

    listProjectUsers(idProject: number): Observable<ProjectUsers[]>{
        return this.http.get<ProjectUsers[]>(`${baseUrl}/project-users/project/${idProject}`);
    }

}
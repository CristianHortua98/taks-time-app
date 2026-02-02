import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ListProjectsResponse } from "../interfaces/list-projects-response.interface";
import { ProjectResponse } from "../interfaces/project-response.interface";

const baseUrl = environment.baseUrl;

@Injectable({
    providedIn: 'root'
})
export class ProjectService {

    private http = inject(HttpClient);

    listProjects(): Observable<ListProjectsResponse>{
        return this.http.get<ListProjectsResponse>(`${baseUrl}/projects`);
    }

    projectById(idProject: number): Observable<ProjectResponse>{
        return this.http.get<ProjectResponse>(`${baseUrl}/projects/${idProject}`);
    }


}
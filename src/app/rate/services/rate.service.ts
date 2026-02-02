import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ListRatesResponse } from "../interfaces/list-rates-response.interface";

const baseUrl = environment.baseUrl;

@Injectable({
    providedIn: 'root'
})
export class RateService {

    private http = inject(HttpClient);


    listRates(): Observable<ListRatesResponse>{
        return this.http.get<ListRatesResponse>(`${baseUrl}/rates`);
    }


}
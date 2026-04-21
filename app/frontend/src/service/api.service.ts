import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Container } from "../models/containers";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root'})
export class ApiService {
    private readonly baseurl = 'http://localhost:8080';

    http = inject(HttpClient)

    listContainers(): Observable<Container[]> {
        return this.http.get<Container[]>(`${this.baseurl}/containers`);
    }

    // runContainer(id: string): Observable<Container> {
    //     return this.http.post<Container>(`${this.baseurl}/containers/${id}/restart`, {});
    // }

    stopContainer(id: string): Observable<Container> {
        return this.http.post<Container>(`${this.baseurl}/containers/${id}/stop`, {});
    }

    restartContainer(id: string): Observable<Container> {
        return this.http.post<Container>(`${this.baseurl}/containers/${id}/restart`, {});
    }

    removeContainer(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseurl}/containers/${id}?force=true`);
    }
}
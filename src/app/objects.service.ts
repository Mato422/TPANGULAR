import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiObject } from './api-object';

@Injectable({
  providedIn: 'root'
})
export class ObjectsService {
  private baseUrl = 'https://api.restful-api.dev/objects';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiObject[]> {
    return this.http.get<ApiObject[]>(this.baseUrl);
  }

  create(obj: ApiObject): Observable<ApiObject> {
    const body = {
      name: obj.name,
      data: obj.data ?? {}
    };
    return this.http.post<ApiObject>(this.baseUrl, body);
  }

  update(id: string, obj: ApiObject): Observable<ApiObject> {
    const body = {
      name: obj.name,
      data: obj.data ?? {}
    };
    return this.http.put<ApiObject>(`${this.baseUrl}/${id}`, body);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

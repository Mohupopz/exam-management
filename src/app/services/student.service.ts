import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'https://localhost:4200/api/students';

  constructor(private http: HttpClient) {}

  searchStudents(search: string): Observable<Student[]> {
    const params = new HttpParams().set('search', search);
    return this.http.get<Student[]>(this.apiUrl, { params });
  }
}

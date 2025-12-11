import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ExamService {

  private apiUrl = 'http://localhost:4200/api/exams';

  constructor(private http: HttpClient) {}

  saveExam(payload: any) {
    return this.http.post(this.apiUrl, payload);
  }
}

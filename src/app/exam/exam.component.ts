import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient, HttpParams } from '@angular/common/http';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';
import { SubjectService } from '../services/subject.service';
import { Subject } from '../models/subject.model';
import { ExamService } from '../services/exam.service';


@Component({
  selector: 'app-exam',
  templateUrl: './exam.component.html',
  styleUrls: ['./exam.component.css']
})
export class ExamComponent implements OnInit {


  ngOnInit(): void {
  this.loadSubjects();
}

  constructor(private http: HttpClient,
     private subjectService: SubjectService,
       private examService: ExamService 
  ) {


  }


students: any[] = [];
selectedStudent: any = null;
studentSearchText: string = '';
subjects: Subject[] = [];

searchStudents(): void {
  console.log('searchStudents fired:', this.studentSearchText);

  if (this.studentSearchText.length < 2) {
    this.students = [];
    return;
  }

  const params = new HttpParams().set('search', this.studentSearchText);

this.http.get<any[]>('http://localhost:4200/api/students', { params })
    .subscribe({
      next: (res: any[]) => {
        console.log('Backend response:', res);
        this.students = res;
      },
      error: (err: any) => {
        console.error('Student API error', err);
        this.students = [];
      }
    });
}

selectStudent(student: any): void {
  this.selectedStudent = student;
  this.studentSearchText = student.studentName;
  this.students = [];
}


loadSubjects(): void {
  this.subjectService.getSubjects().subscribe({
    next: (res: Subject[]) => {
      console.log('Subjects from backend:', res);
      this.subjects = res;
    },
    error: (err) => {
      console.error('Subject API error:', err);
    }
  });
}


  examYear: number = new Date().getFullYear();

  selectedSubject: any = null;
  marks: number | null = null;

  examDetails: any[] = [];
  totalMarks: number = 0;
  result: string = '';

  addSubject(): void {
    if (!this.selectedSubject) {
      alert('Select a subject');
      return;
    }

    if (this.marks === null || this.marks < 0 || this.marks > 100) {
      alert('Marks must be between 0 and 100');
      return;
    }

    const exists = this.examDetails.some(
      d => d.subjectID === this.selectedSubject.subjectID
    );
    if (exists) {
      alert('Subject already added');
      return;
    }

    this.examDetails.push({
      subjectID: this.selectedSubject.subjectID,
      subjectName: this.selectedSubject.subjectName,
      marks: this.marks
    });

    this.calculateTotal();
    this.selectedSubject = null;
    this.marks = null;
  }

  removeSubject(index: number): void {
    this.examDetails.splice(index, 1);
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalMarks = this.examDetails.reduce(
      (sum, s) => sum + s.marks, 0
    );

    if (this.examDetails.length === 0) {
      this.result = '';
      return;
    }

    const isPass = this.examDetails.every(s => s.marks >= 25);
    this.result = isPass ? 'PASS' : 'FAIL';
  }

  saveExam(): void {
  if (!this.selectedStudent || this.examDetails.length === 0) {
    alert('Fill all details');
    return;
  }

  const payload = {
    studentID: this.selectedStudent.studentID,
    examYear: this.examYear,
    details: this.examDetails.map(s => ({
      subjectID: s.subjectID,
      marks: s.marks
    }))
  };

  console.log("Sending payload:", payload);

  this.examService.saveExam(payload).subscribe({
    next: (res) => {
      console.log("Save success:", res);
      alert("Exam saved successfully!");

      this.selectedStudent = null;
      this.studentSearchText = "";
      this.examDetails = [];
      this.totalMarks = 0;
      this.result = "";
    },
    error: (err) => {
      console.error("Save error:", err);
      alert("Failed to save exam.");
    }
  });
}

}

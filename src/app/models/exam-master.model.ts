import { ExamDetail } from './exam-detail.model';

export interface ExamMaster {
  masterID?: number;
  studentID: number;
  examYear: number;
  totalMark?: number;
  passOrFail?: string;
  createTime?: string;
  examDetails: ExamDetail[];
}

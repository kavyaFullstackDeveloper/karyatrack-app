
export interface DailyReport {
  id: string;
  workerName: string;
  role: string;
  mandal: string;
  note: string;
  photoUri?: string | null;
  gps?: string | null;
  submittedAt: string;
}

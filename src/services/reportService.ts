
import { supabase } from './supabaseClient';
import { DailyReport } from '../types/report';

export async function fetchReports(): Promise<DailyReport[]> {
  const { data, error } = await supabase
    .from('daily_reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) {
    console.error('Fetch error:', error);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    workerName: row.worker_name,
    role: row.role,
    mandal: row.mandal,
    note: row.note,
    photoUri: row.photo_uri,
    gps: row.gps,
    submittedAt: new Date(row.created_at).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }));
}

export async function createReport(report: Omit<DailyReport, 'id' | 'submittedAt'>) {
  const { error } = await supabase.from('daily_reports').insert({
    worker_name: report.workerName,
    role: report.role,
    mandal: report.mandal,
    note: report.note,
    photo_uri: report.photoUri ?? null,
    gps: report.gps ?? null,
  });

  if (error) {
    console.error('Insert error:', error);
    throw error;
  }
}

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
  user_id: string;
}

export interface DashboardData {
  studentName: string;
  lessonsAhead: number;
  streakDays: number;
  contributions: number;
  nextSessionInMinutes: number;
  nextSessionCourse: string;
  nextSessionLesson: string;
  activity: number[];
}

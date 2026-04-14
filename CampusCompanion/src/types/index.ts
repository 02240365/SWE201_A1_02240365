export interface Contact {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  office: string;
  icon: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  time: string;
  venue: string;
  instructor: string;
  day: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  isUrgent: boolean;
  category: string;
}

export interface ScheduleDay {
  day: string;
  courses: Course[];
}
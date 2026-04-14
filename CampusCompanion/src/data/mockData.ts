import { Contact, Course, Notice, ScheduleDay } from '../types';

export const contactsData: Contact[] = [
  {
    id: '1',
    name: 'Mr. Tashi',
    role: 'Dean of Academics',
    department: 'Academic Affairs',
    phone: '+975-17111111',
    email: 'dean.academics@cst.edu.bt',
    office: 'Academic Block, Room 2',
    icon: 'school'
  },
  {
    id: '2',
    name: 'Mr. Tenzin Wangdi',
    role: 'ICT Officer',
    department: 'IT Services',
    phone: '+975-17222222',
    email: 'tenzinwangdi.cst@rub.edu.bt',
    office: 'IT Center, Room 5',
    icon: 'laptop'
  },
  {
    id: '3',
    name: 'Mr. Purna Bdr Mongar',
    role: 'Student Services Officer',
    department: 'Student Affairs',
    phone: '+975-17333333',
    email: 'purnabdrmongar.cst@rub.edu.bt',
    office: 'Student Center',
    icon: 'people'
  },
  {
    id: '4',
    name: 'Ms. Pema Choden',
    role: 'Library Services',
    department: 'Learning Resources',
    phone: '+975-17444444',
    email: 'pemachoden.cst@rub.edu.bt',
    office: 'Library',
    icon: 'library'
  },
  {
    id: '5',
    name: 'Mr. Yeshi Jamtsho',
    role: 'Program Leader (SWE)',
    department: 'Software Engineering',
    phone: '+975-17555555',
    email: 'yjamtsho.cst@rub.edu.bt',
    office: 'SWE Department, Room IT Middle Floor',
    icon: 'person'
  }
];

export const scheduleData: ScheduleDay[] = [
  {
    day: 'Monday',
    courses: [
      {
        id: 'm1',
        code: 'CTE205',
        name: 'Operating Systems',
        time: '09:00 AM - 10:30 AM',
        venue: 'IT-06',
        instructor: 'Mr. Ashis Chettri',
        day: 'Monday'
      },
      {
        id: 'm2',
        code: 'DIS303',
        name: 'Cryptology',
        time: '11:00 AM - 12:30 PM',
        venue: 'IT-06',
        instructor: 'Ms. Kezang Dema',
        day: 'Monday'
      }
    ]
  },
  {
    day: 'Tuesday',
    courses: [
      {
        id: 't1',
        code: 'SWE201',
        name: 'Cross Platform',
        time: '09:00 AM - 10:30 AM',
        venue: 'IT-06',
        instructor: 'Mr. Saroj',
        day: 'Tuesday'
      },
      {
        id: 't2',
        code: 'MAT301',
        name: 'Discrete Mathematics',
        time: '02:00 PM - 03:30 PM',
        venue: 'Room 101',
        instructor: 'Mr. Kinley Wangchuk',
        day: 'Tuesday'
      }
    ]
  },
  {
    day: 'Wednesday',
    courses: [
      {
        id: 'w1',
        code: 'SWE201',
        name: 'Cross Platform',
        time: '09:00 AM - 10:30 AM',
        venue: 'IT-06',
        instructor: 'Mr. Saroj',
        day: 'Wednesday'
      },
      {
        id: 'w2',
        code: 'SWE204',
        name: 'Software Engineering',
        time: '11:00 AM - 12:30 PM',
        venue: 'Room 205',
        instructor: 'Dr. Pema Choden',
        day: 'Wednesday'
      }
    ]
  },
  {
    day: 'Thursday',
    courses: [
      {
        id: 'th1',
        code: 'SWE203',
        name: 'Database Management',
        time: '09:00 AM - 10:30 AM',
        venue: 'Room 205',
        instructor: 'Dr. Tashi Dorji',
        day: 'Thursday'
      },
      {
        id: 'th2',
        code: 'SWE202',
        name: 'Web Technologies',
        time: '02:00 PM - 03:30 PM',
        venue: 'Lab 302',
        instructor: 'Ms. Dechen Choki',
        day: 'Thursday'
      }
    ]
  },
  {
    day: 'Friday',
    courses: [
      {
        id: 'f1',
        code: 'SWE204',
        name: 'Software Engineering',
        time: '09:00 AM - 10:30 AM',
        venue: 'Room 205',
        instructor: 'Dr. Pema Choden',
        day: 'Friday'
      },
      {
        id: 'f2',
        code: 'MAT301',
        name: 'Discrete Mathematics',
        time: '11:00 AM - 12:30 PM',
        venue: 'Room 101',
        instructor: 'Mr. Kinley Wangchuk',
        day: 'Friday'
      }
    ]
  }
];

export const noticesData: Notice[] = [
  {
    id: '1',
    title: '📢 Mid-Term Examination Schedule Released',
    content: 'Mid-term examinations will commence from April 15th, 2026. Please check the detailed schedule on the notice board.',
    date: '2026-04-01',
    author: 'Examination Committee',
    isUrgent: true,
    category: 'Examination'
  },
  {
    id: '2',
    title: '💻 Workshop on React Native',
    content: 'A 2-day workshop on React Native development will be held on April 20-21. Register before April 15th.',
    date: '2026-03-28',
    author: 'Software Engineering Club',
    isUrgent: false,
    category: 'Workshop'
  },
  {
    id: '3',
    title: '🏆 Annual Sports Day Registration',
    content: 'Registration for Annual Sports Day 2026 is now open. Last date: April 10th.',
    date: '2026-03-25',
    author: 'Sports Committee',
    isUrgent: false,
    category: 'Event'
  },
  {
    id: '4',
    title: '📚 Library Timings Changed',
    content: 'Library will remain open until 8 PM during examination period starting April 10th.',
    date: '2026-03-20',
    author: 'Central Library',
    isUrgent: false,
    category: 'Announcement'
  },
  {
    id: '5',
    title: '⚠️ Campus Maintenance Notice',
    content: 'Academic Block will be closed on Saturday, April 5th for maintenance work.',
    date: '2026-03-18',
    author: 'Facilities Department',
    isUrgent: true,
    category: 'Maintenance'
  }
];
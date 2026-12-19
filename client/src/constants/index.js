export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Mechanical',
  'Civil',
  'Electronics',
  'Other',
];

export const COURSES = [
  'B.Tech CSE',
  'M.Tech CSE',
  'BCA',
  'B.Tech IT',
  'M.Tech IT',
  'B.Sc IT',
  'B.Tech Mechanical',
  'M.Tech Mechanical',
  'B.Tech Civil',
  'M.Tech Civil',
  'B.Tech ECE',
  'B.Tech EEE',
  'BBA',
  'MBA',
  'B.Com',
];

export const YEARS = [1, 2, 3, 4, 5];
export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const GENDERS = ['Male', 'Female', 'Other'];
export const STATUSES = ['Active', 'Inactive', 'Graduated'];

export const SORT_OPTIONS = [
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'studentId', label: 'Student ID (Asc)' },
  { value: 'studentId-desc', label: 'Student ID (Desc)' },
  { value: 'enrollmentDate-desc', label: 'Enrollment (Newest)' },
  { value: 'enrollmentDate', label: 'Enrollment (Oldest)' },
  { value: 'department', label: 'Department (A–Z)' },
  { value: 'department-desc', label: 'Department (Z–A)' },
];

export const STATUS_COLORS = {
  Active: 'success',
  Inactive: 'warning',
  Graduated: 'brand',
};
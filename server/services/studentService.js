import Student from '../models/Student.js';
import AppError from '../utils/AppError.js';

const buildSort = (sortParam) => {
  if (!sortParam) return { createdAt: -1 };

  const sortMap = {
    name: { firstName: 1, lastName: 1 },
    'name-desc': { firstName: -1, lastName: -1 },
    studentId: { studentId: 1 },
    'studentId-desc': { studentId: -1 },
    enrollmentDate: { enrollmentDate: 1 },
    'enrollmentDate-desc': { enrollmentDate: -1 },
    department: { department: 1 },
    'department-desc': { department: -1 },
  };

  return sortMap[sortParam] || { createdAt: -1 };
};

export const getStudents = async (query) => {
  const {
    search,
    department,
    course,
    year,
    semester,
    gender,
    status,
    sort,
    page = '1',
    limit = '10',
  } = query;

  const filter = {};

  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { firstName: regex },
      { lastName: regex },
      { email: regex },
      { studentId: regex },
      { phone: regex },
    ];
  }

  if (department && department !== 'All') filter.department = department;
  if (course && course !== 'All') filter.course = course;
  if (year && year !== 'All') filter.year = Number(year);
  if (semester && semester !== 'All') filter.semester = Number(semester);
  if (gender && gender !== 'All') filter.gender = gender;
  if (status && status !== 'All') filter.status = status;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
  const skip = (pageNum - 1) * limitNum;

  const [students, totalStudents] = await Promise.all([
    Student.find(filter)
      .sort(buildSort(sort))
      .skip(skip)
      .limit(limitNum)
      .populate('createdBy', 'name email')
      .lean({ virtuals: true }),
    Student.countDocuments(filter),
  ]);

  return {
    students,
    currentPage: pageNum,
    totalPages: Math.ceil(totalStudents / limitNum) || 1,
    totalStudents,
    limit: limitNum,
  };
};

export const getStudentById = async (id) => {
  const student = await Student.findById(id).populate('createdBy', 'name email');
  if (!student) throw new AppError('Student not found', 404);
  return student;
};

export const createStudent = async (data, userId) => {
  const student = await Student.create({ ...data, createdBy: userId });
  return student;
};

export const updateStudent = async (id, data) => {
  const student = await Student.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  );
  if (!student) throw new AppError('Student not found', 404);
  return student;
};

export const deleteStudent = async (id) => {
  const student = await Student.findByIdAndDelete(id);
  if (!student) throw new AppError('Student not found', 404);
  return student;
};
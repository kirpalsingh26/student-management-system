import * as studentService from '../services/studentService.js';
import { asyncHandler } from '../utils/errorHandler.js';

export const getStudents = asyncHandler(async (req, res) => {
  const result = await studentService.getStudents(req.query);
  res.json({
    success: true,
    message: 'Students retrieved successfully',
    data: result,
  });
});

export const getStudent = asyncHandler(async (req, res) => {
  const student = await studentService.getStudentById(req.params.id);
  res.json({
    success: true,
    message: 'Student retrieved successfully',
    data: { student },
  });
});

export const createStudent = asyncHandler(async (req, res) => {
  const student = await studentService.createStudent(req.body, req.user._id);
  res.status(201).json({
    success: true,
    message: 'Student added successfully',
    data: { student },
  });
});

export const updateStudent = asyncHandler(async (req, res) => {
  const student = await studentService.updateStudent(req.params.id, req.body);
  res.json({
    success: true,
    message: 'Student updated successfully',
    data: { student },
  });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  await studentService.deleteStudent(req.params.id);
  res.json({
    success: true,
    message: 'Student deleted successfully',
    data: null,
  });
});
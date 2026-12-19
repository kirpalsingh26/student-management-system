import express from 'express';
import * as studentController from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';
import {
  validate,
  studentSchema,
  studentsQuerySchema,
} from '../validators/schemas.js';

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(validate(studentsQuerySchema), studentController.getStudents)
  .post(validate(studentSchema), studentController.createStudent);

router
  .route('/:id')
  .get(studentController.getStudent)
  .put(validate(studentSchema), studentController.updateStudent)
  .delete(studentController.deleteStudent);

export default router;
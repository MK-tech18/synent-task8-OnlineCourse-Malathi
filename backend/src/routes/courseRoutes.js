const express = require('express');
const courseController = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');
const {
  courseValidationRules,
  validateRequest,
} = require('../middleware/validation');

const router = express.Router();

// Public/Semi-protected routes
router.get('/', protect, courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);

// Instructor routes
router.post(
  '/',
  protect,
  authorize('instructor'),
  courseValidationRules(),
  validateRequest,
  courseController.createCourse
);

router.get(
  '/instructor/my-courses',
  protect,
  authorize('instructor'),
  courseController.getInstructorCourses
);

router.put(
  '/:id',
  protect,
  authorize('instructor'),
  courseController.updateCourse
);

router.delete(
  '/:id',
  protect,
  authorize('instructor', 'admin'),
  courseController.deleteCourse
);
router.post(
  '/:id/publish',
  protect,
  authorize('instructor', 'admin'),
  courseController.publishCourse
);

module.exports = router;

const express = require('express');
const enrollmentController = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');
const {
  enrollmentValidationRules,
  validateRequest,
} = require('../middleware/validation');

const router = express.Router();

// Protected routes
router.post(
  '/',
  protect,
  enrollmentValidationRules(),
  validateRequest,
  enrollmentController.enrollCourse
);

router.get('/', protect, enrollmentController.getEnrollments);
router.get(
  '/admin/all',
  protect,
  authorize('admin'),
  enrollmentController.getAllEnrollments
);
router.get(
  '/:enrollmentId',
  protect,
  enrollmentController.getEnrollmentDetails
);
router.post('/mark-complete', protect, enrollmentController.markLessonComplete);
router.delete('/:enrollmentId', protect, enrollmentController.cancelEnrollment);

module.exports = router;

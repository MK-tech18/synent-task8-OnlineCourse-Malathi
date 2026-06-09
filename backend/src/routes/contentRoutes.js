const express = require('express');
const sectionController = require('../controllers/sectionController');
const lessonController = require('../controllers/lessonController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Protected routes for instructors and admins
router.post('/:courseId/sections', protect, authorize('instructor', 'admin'), sectionController.createSection);
router.put('/sections/:sectionId', protect, authorize('instructor', 'admin'), sectionController.updateSection);
router.delete('/sections/:sectionId', protect, authorize('instructor', 'admin'), sectionController.deleteSection);

router.post('/sections/:sectionId/lessons', protect, authorize('instructor', 'admin'), lessonController.createLesson);
router.get('/lessons/:lessonId', lessonController.getLesson);
router.put('/lessons/:lessonId', protect, authorize('instructor', 'admin'), lessonController.updateLesson);
router.delete('/lessons/:lessonId', protect, authorize('instructor', 'admin'), lessonController.deleteLesson);

module.exports = router;

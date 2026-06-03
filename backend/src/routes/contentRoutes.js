const express = require('express');
const sectionController = require('../controllers/sectionController');
const lessonController = require('../controllers/lessonController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Protected routes for instructors only
router.post('/:courseId/sections', protect, authorize('instructor'), sectionController.createSection);
router.put('/sections/:sectionId', protect, authorize('instructor'), sectionController.updateSection);
router.delete('/sections/:sectionId', protect, authorize('instructor'), sectionController.deleteSection);

router.post('/sections/:sectionId/lessons', protect, authorize('instructor'), lessonController.createLesson);
router.get('/lessons/:lessonId', lessonController.getLesson);
router.put('/lessons/:lessonId', protect, authorize('instructor'), lessonController.updateLesson);
router.delete('/lessons/:lessonId', protect, authorize('instructor'), lessonController.deleteLesson);

module.exports = router;

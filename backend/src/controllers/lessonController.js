const Lesson = require('../models/Lesson');
const Section = require('../models/Section');

exports.createLesson = async (req, res, next) => {
  try {
    const { sectionId } = req.params;
    const { title, description, videoUrl, videoDuration, content, isPreview } = req.body;

    const section = await Section.findById(sectionId);

    if (!section) {
      return res.status(404).json({
        success: false,
        message: 'Section not found',
      });
    }

    // Get order
    const lastLesson = await Lesson.findOne({ section: sectionId }).sort({ order: -1 });
    const order = lastLesson ? lastLesson.order + 1 : 1;

    const lesson = new Lesson({
      title,
      description,
      section: sectionId,
      course: section.course,
      videoUrl,
      videoDuration,
      content,
      order,
      isPreview,
    });

    await lesson.save();

    // Add to section
    await Section.findByIdAndUpdate(sectionId, {
      $push: { lessons: lesson._id },
    });

    res.status(201).json({
      success: true,
      message: 'Lesson created',
      lesson,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getLesson = async (req, res, next) => {
  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.findById(lessonId).populate('section');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    res.status(200).json({
      success: true,
      lesson,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateLesson = async (req, res, next) => {
  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.findByIdAndUpdate(lessonId, req.body, {
      new: true,
    });

    res.status(200).json({
      success: true,
      message: 'Lesson updated',
      lesson,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteLesson = async (req, res, next) => {
  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.findByIdAndDelete(lessonId);

    if (lesson) {
      await Section.findByIdAndUpdate(lesson.section, {
        $pull: { lessons: lessonId },
      });
    }

    res.status(200).json({
      success: true,
      message: 'Lesson deleted',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

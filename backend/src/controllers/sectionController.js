const Section = require('../models/Section');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

exports.createSection = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { title, description } = req.body;

    // Verify course ownership
    const course = await Course.findById(courseId);
    if (!course || course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add section to this course',
      });
    }

    // Get order
    const lastSection = await Section.findOne({ course: courseId }).sort({ order: -1 });
    const order = lastSection ? lastSection.order + 1 : 1;

    const section = new Section({
      title,
      description,
      course: courseId,
      order,
    });

    await section.save();

    // Add to course
    await Course.findByIdAndUpdate(courseId, {
      $push: { sections: section._id },
    });

    res.status(201).json({
      success: true,
      message: 'Section created',
      section,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateSection = async (req, res, next) => {
  try {
    const { sectionId } = req.params;

    const section = await Section.findByIdAndUpdate(sectionId, req.body, {
      new: true,
    });

    res.status(200).json({
      success: true,
      section,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteSection = async (req, res, next) => {
  try {
    const { sectionId } = req.params;

    const section = await Section.findByIdAndDelete(sectionId);

    if (section) {
      await Lesson.deleteMany({ section: sectionId });
      await Course.findByIdAndUpdate(section.course, {
        $pull: { sections: sectionId },
      });
    }

    res.status(200).json({
      success: true,
      message: 'Section deleted',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

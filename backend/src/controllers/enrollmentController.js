const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const Section = require('../models/Section');
const Lesson = require('../models/Lesson');
const { asyncHandler } = require('../middleware/errorHandler');

exports.enrollCourse = asyncHandler(async (req, res) => {
  const {
    courseId,
    firstName,
    lastName,
    email,
    phone,
    alternatePhone,
    address,
    city,
    state,
    pincode,
  } = req.body;
  const studentId = req.user._id;

  const course = await Course.findById(courseId);
  if (!course) {
    return res
      .status(404)
      .json({ success: false, message: 'Course not found' });
  }

  const existingEnrollment = await Enrollment.findOne({
    student: studentId,
    course: courseId,
  });

  if (existingEnrollment) {
    return res.status(400).json({
      success: false,
      message: 'Already enrolled in this course',
    });
  }

  const enrollment = await Enrollment.create({
    student: studentId,
    course: courseId,
    firstName,
    lastName,
    email,
    phone,
    alternatePhone,
    address,
    city,
    state,
    pincode,
    status: 'active',
  });

  await Course.findByIdAndUpdate(courseId, {
    $addToSet: { students: studentId },
    $inc: { enrollments: 1 },
  });

  await User.findByIdAndUpdate(studentId, {
    $addToSet: { enrolledCourses: courseId },
  });

  res.status(201).json({
    success: true,
    message: 'Enrolled successfully',
    enrollment,
  });
});

exports.getEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course')
      .populate('payment')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getEnrollmentDetails = async (req, res, next) => {
  try {
    const { enrollmentId } = req.params;

    const enrollment = await Enrollment.findById(enrollmentId).populate({
      path: 'course',
      populate: { path: 'sections', populate: { path: 'lessons' } },
    });

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    // Check authorization
    if (enrollment.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this enrollment',
      });
    }

    res.status(200).json({
      success: true,
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.markLessonComplete = async (req, res, next) => {
  try {
    const { enrollmentId, lessonId } = req.body;

    const enrollment = await Enrollment.findById(enrollmentId);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    if (enrollment.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    if (!enrollment.completedLessons.includes(lessonId)) {
      enrollment.completedLessons.push(lessonId);

      // Calculate progress
      const course = await Course.findById(enrollment.course).populate(
        'sections'
      );
      let totalLessons = 0;

      for (const section of course.sections) {
        const sectionData = await Section.findById(section).populate('lessons');
        totalLessons += sectionData.lessons.length;
      }

      enrollment.progress = Math.round(
        (enrollment.completedLessons.length / totalLessons) * 100
      );

      if (enrollment.progress === 100) {
        enrollment.status = 'completed';
        enrollment.completionDate = new Date();
      }
    }

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: 'Lesson marked as complete',
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.cancelEnrollment = async (req, res, next) => {
  try {
    const { enrollmentId } = req.params;

    const enrollment = await Enrollment.findById(enrollmentId);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    if (enrollment.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    enrollment.status = 'cancelled';
    await enrollment.save();

    res.status(200).json({
      success: true,
      message: 'Enrollment cancelled',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({})
    .populate('course', 'title price')
    .populate('student', 'firstName lastName email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    enrollments,
  });
});

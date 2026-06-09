const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Review = require('../models/Review');

exports.createCourse = async (courseData, instructorId) => {
  const course = new Course({
    ...courseData,
    instructor: instructorId,
  });

  return await course.save();
};

exports.updateCourse = async (courseId, updateData) => {
  return await Course.findByIdAndUpdate(courseId, updateData, { new: true });
};

exports.getCourseById = async (courseId) => {
  return await Course.findById(courseId)
    .populate('instructor', 'firstName lastName profileImage specialization')
    .populate({
      path: 'sections',
      populate: { path: 'lessons' }
    })
    .populate('reviews');
};

exports.getAllCourses = async (filters = {}, pagination = {}) => {
  const { category, level, minPrice, maxPrice, search, isAdmin = false } = filters;
  const { page = 1, limit = 10 } = pagination;

  let query = {};

  if (category) query.category = category;
  if (level) query.level = level;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = minPrice;
    if (maxPrice) query.price.$lte = maxPrice;
  }
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  if (!isAdmin) {
    query.isPublished = true;
  }

  const skip = (page - 1) * limit;

  const courses = await Course.find(query)
    .populate('instructor', 'firstName lastName profileImage')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Course.countDocuments(query);

  return {
    courses,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

exports.getInstructorCourses = async (instructorId) => {
  return await Course.find({ instructor: instructorId }).populate('sections');
};

exports.addReview = async (courseId, studentId, reviewData) => {
  // Check if student is enrolled
  const enrollment = await Enrollment.findOne({
    course: courseId,
    student: studentId,
  });

  if (!enrollment) {
    throw new Error('You must be enrolled to review this course');
  }

  const review = new Review({
    ...reviewData,
    course: courseId,
    student: studentId,
    isVerifiedPurchase: true,
  });

  await review.save();

  // Update course rating
  const allReviews = await Review.find({ course: courseId });
  const avgRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

  await Course.findByIdAndUpdate(courseId, {
    rating: avgRating,
    $push: { reviews: review._id },
  });

  return review;
};

exports.deleteCourse = async (courseId) => {
  return await Course.findByIdAndDelete(courseId);
};

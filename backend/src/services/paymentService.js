const Razorpay = require('razorpay');
const crypto = require('crypto');
const Payment = require('../models/Payment');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { isDemoPaymentMode } = require('../utils/paymentMode');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.createPaymentOrder = async (
  studentId,
  courseId,
  enrollmentData = {}
) => {
  const course = await Course.findById(courseId);

  if (!course) {
    throw new AppError('Course not found', 404);
  }

  if (!course.isPublished) {
    throw new AppError('Course is not available for enrollment', 400);
  }

  if (course.price <= 0) {
    throw new AppError(
      'This course is free. Use direct enrollment instead.',
      400
    );
  }

  const existingEnrollment = await Enrollment.findOne({
    student: studentId,
    course: courseId,
  });

  if (existingEnrollment) {
    throw new AppError('Already enrolled in this course', 400);
  }

  const amount = course.price;
  const demoMode = isDemoPaymentMode();
  let order;

  if (demoMode) {
    order = {
      id: `order_demo_${Date.now()}`,
      amount: Math.round(amount * 100),
      currency: 'INR',
    };
  } else {
    order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `${studentId}-${courseId}-${Date.now()}`,
    });
  }

  const payment = await Payment.create({
    student: studentId,
    course: courseId,
    amount,
    razorpayOrderId: order.id,
    status: 'pending',
    paymentMethod: enrollmentData.paymentMethod || (demoMode ? 'wallet' : 'razorpay'),
    ...enrollmentData,
  });

  return {
    orderId: order.id,
    amount: order.amount,
    amountInRupees: amount,
    currency: order.currency,
    paymentId: payment._id,
    demoMode,
    keyId: process.env.RAZORPAY_KEY_ID,
    courseTitle: course.title,
  };
};

exports.verifyPayment = async (
  razorpayPaymentId,
  razorpayOrderId,
  signature,
  demoMode = false
) => {
  if (demoMode && isDemoPaymentMode()) {
    if (!razorpayOrderId?.startsWith('order_demo_')) {
      throw new AppError('Invalid demo payment order', 400);
    }
    return true;
  }

  const body = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  if (expectedSignature !== signature) {
    throw new AppError('Payment verification failed', 400);
  }

  return true;
};

exports.completePayment = async (paymentRecord, razorpayPaymentId) => {
  const existingEnrollment = await Enrollment.findOne({
    student: paymentRecord.student,
    course: paymentRecord.course,
  });

  if (existingEnrollment) {
    paymentRecord.status = 'completed';
    paymentRecord.razorpayPaymentId = razorpayPaymentId;
    paymentRecord.transactionId = razorpayPaymentId;
    await paymentRecord.save();
    return existingEnrollment;
  }

  paymentRecord.razorpayPaymentId = razorpayPaymentId;
  paymentRecord.status = 'completed';
  paymentRecord.transactionId = razorpayPaymentId;
  await paymentRecord.save();

  const enrollment = await Enrollment.create({
    student: paymentRecord.student,
    course: paymentRecord.course,
    payment: paymentRecord._id,
    firstName: paymentRecord.firstName,
    lastName: paymentRecord.lastName,
    email: paymentRecord.email,
    phone: paymentRecord.phone,
    alternatePhone: paymentRecord.alternatePhone,
    address: paymentRecord.address,
    city: paymentRecord.city,
    state: paymentRecord.state,
    pincode: paymentRecord.pincode,
    status: 'active',
  });

  await Course.findByIdAndUpdate(paymentRecord.course, {
    $addToSet: { students: paymentRecord.student },
    $inc: { enrollments: 1 },
  });

  await User.findByIdAndUpdate(paymentRecord.student, {
    $addToSet: { enrolledCourses: paymentRecord.course },
  });

  return enrollment;
};

exports.refundPayment = async (paymentId) => {
  const payment = await Payment.findById(paymentId);

  if (!payment) {
    throw new AppError('Payment not found', 404);
  }

  if (
    isDemoPaymentMode() ||
    payment.razorpayPaymentId?.startsWith('pay_demo_')
  ) {
    payment.status = 'refunded';
    await payment.save();
    return { id: `rfnd_demo_${Date.now()}`, status: 'processed' };
  }

  const refund = await razorpay.payments.refund(payment.razorpayPaymentId, {
    amount: Math.round(payment.amount * 100),
  });

  payment.status = 'refunded';
  await payment.save();

  return refund;
};

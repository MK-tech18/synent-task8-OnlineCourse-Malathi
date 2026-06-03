const paymentService = require('../services/paymentService');
const Payment = require('../models/Payment');
const { asyncHandler } = require('../middleware/errorHandler');

exports.createPaymentOrder = asyncHandler(async (req, res) => {
  const { courseId, firstName, lastName, email, phone, alternatePhone } = req.body;
  const result = await paymentService.createPaymentOrder(req.user._id, courseId, {
    firstName,
    lastName,
    email,
    phone,
    alternatePhone,
  });

  res.status(201).json({
    success: true,
    message: result.demoMode
      ? 'Demo payment order created (no real charge)'
      : 'Payment order created',
    data: result,
  });
});

exports.verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    paymentId,
    demoMode,
  } = req.body;

  await paymentService.verifyPayment(
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature,
    demoMode
  );

  const payment = await Payment.findById(paymentId);
  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment record not found' });
  }

  const enrollment = await paymentService.completePayment(payment, razorpay_payment_id);

  res.status(200).json({
    success: true,
    message: 'Payment verified and enrollment created',
    enrollment,
  });
});

exports.getPaymentHistory = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ student: req.user._id })
    .populate('course', 'title price')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    payments,
  });
});

exports.requestRefund = asyncHandler(async (req, res) => {
  const { paymentId } = req.body;
  const payment = await Payment.findById(paymentId);

  if (!payment) {
    return res.status(404).json({ success: false, message: 'Payment not found' });
  }

  if (payment.student.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to refund this payment',
    });
  }

  const refund = await paymentService.refundPayment(paymentId);

  res.status(200).json({
    success: true,
    message: 'Refund processed successfully',
    refund,
  });
});

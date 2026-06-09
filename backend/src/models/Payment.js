const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    alternatePhone: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    cardHolderName: String,
    cardNumber: String, // Masked in real apps
    expiryDate: String,
    cvv: String,
    upiId: String,
    bankName: String,
    accountHolderName: String,
    currency: {
      type: String,
      default: 'INR',
    },
    paymentMethod: {
      type: String,
      enum: ['razorpay', 'credit_card', 'debit_card', 'wallet', 'card', 'upi', 'netbanking'],
      default: 'razorpay',
    },
    razorpayOrderId: {
      type: String,
      unique: true,
      sparse: true,
    },
    razorpayPaymentId: {
      type: String,
      unique: true,
      sparse: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    receipt: {
      type: String,
      default: null,
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);

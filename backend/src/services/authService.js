const jwt = require('jsonwebtoken');
const User = require('../models/User');
const crypto = require('crypto');
const AppError = require('../utils/AppError');

exports.generateTokens = (userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  const refreshToken = jwt.sign({ id: userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRE,
  });

  return { token, refreshToken };
};

exports.registerUser = async (userData) => {
  const { firstName, lastName, email, password, phone, role } = userData;

  // Check if user exists
  let user = await User.findOne({ email });
  if (user) {
    throw new AppError('User already exists with this email', 400);
  }

  // Create user
  user = new User({
    firstName,
    lastName,
    email,
    password,
    phone,
    role: role || 'student',
    verificationToken: crypto.randomBytes(32).toString('hex'),
  });

  await user.save();
  return user;
};

exports.loginUser = async (email, password) => {
  // Validation
  if (!email || !password) {
    throw new AppError('Please provide email and password', 400);
  }

  // Check for user
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    throw new AppError('Invalid credentials', 401);
  }

  return user;
};

exports.verifyEmail = async (token) => {
  const user = await User.findOne({ verificationToken: token });

  if (!user) {
    throw new AppError('Invalid verification token', 400);
  }

  user.isVerified = true;
  user.verificationToken = null;
  await user.save();

  return user;
};

exports.requestPasswordReset = async (email) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetToken = resetToken;
  user.resetTokenExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

  await user.save();

  return resetToken;
};

exports.resetPassword = async (token, newPassword) => {
  const user = await User.findOne({
    resetToken: token,
    resetTokenExpire: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError('Invalid or expired reset token', 400);
  }

  user.password = newPassword;
  user.resetToken = undefined;
  user.resetTokenExpire = undefined;

  await user.save();

  return user;
};

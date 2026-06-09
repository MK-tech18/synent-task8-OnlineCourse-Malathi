const User = require('../models/User');
const authService = require('../services/authService');
const emailService = require('../services/emailService');
const { asyncHandler } = require('../middleware/errorHandler');

exports.register = asyncHandler(async (req, res) => {
  const { confirmPassword, ...userData } = req.body;
  const user = await authService.registerUser(userData);

  try {
    await emailService.sendEmailVerification(
      user.email,
      user.verificationToken,
      user.firstName
    );
  } catch (emailError) {
    console.warn('Verification email failed:', emailError.message);
  }

  const { token, refreshToken } = authService.generateTokens(user._id);

  res.status(201).json({
    success: true,
    message: 'User registered successfully. Please verify your email.',
    token,
    refreshToken,
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUser(email, password);
  const { token, refreshToken } = authService.generateTokens(user._id);

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    token,
    refreshToken,
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage,
    },
  });
});

exports.verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const user = await authService.verifyEmail(token);

  res.status(200).json({
    success: true,
    message: 'Email verified successfully',
    user: {
      id: user._id,
      email: user.email,
    },
  });
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const resetToken = await authService.requestPasswordReset(email);
  const user = await User.findOne({ email });

  try {
    await emailService.sendPasswordResetEmail(email, resetToken, user.firstName);
  } catch (emailError) {
    console.warn('Password reset email failed:', emailError.message);
  }

  res.status(200).json({
    success: true,
    message: 'Password reset email sent. Check your inbox.',
  });
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;
  await authService.resetPassword(token, newPassword);

  res.status(200).json({
    success: true,
    message: 'Password reset successfully',
  });
});

exports.refreshToken = (req, res) => {
  try {
    authService.refreshToken(req, res);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate('enrolledCourses')
    .populate('createdCourses');

  res.status(200).json({
    success: true,
    user,
  });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, phone, bio, specialization, socialLinks } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      firstName,
      lastName,
      phone,
      bio,
      specialization,
      socialLinks,
    },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user,
  });
});

exports.logout = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

exports.getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    users,
  });
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  // Prevent admin from deleting themselves
  if (user._id.toString() === req.user.id) {
    return res.status(400).json({ success: false, message: 'Cannot delete your own admin account' });
  }

  await user.deleteOne();

  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
  });
});

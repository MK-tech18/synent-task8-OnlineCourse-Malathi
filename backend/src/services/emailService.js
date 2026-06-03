const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

exports.sendEmailVerification = async (email, verificationToken, firstName) => {
  const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Email Verification - Course Planner',
    html: `
      <h2>Welcome ${firstName}!</h2>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
      <p>This link will expire in 24 hours.</p>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

exports.sendPasswordResetEmail = async (email, resetToken, firstName) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Password Reset - Course Planner',
    html: `
      <h2>Password Reset Request</h2>
      <p>Hi ${firstName},</p>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>This link will expire in 10 minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

exports.sendEnrollmentConfirmation = async (email, courseName, studentName) => {
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Course Enrollment Successful - Course Planner',
    html: `
      <h2>Welcome to ${courseName}!</h2>
      <p>Hi ${studentName},</p>
      <p>Your enrollment has been confirmed.</p>
      <p>You can now access the course content and start learning.</p>
      <a href="${process.env.CLIENT_URL}/courses">Access Course</a>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

exports.sendCertificateEmail = async (email, studentName, courseName, certificateUrl) => {
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Certificate Awarded - Course Planner',
    html: `
      <h2>Congratulations ${studentName}!</h2>
      <p>You have successfully completed ${courseName}.</p>
      <p>Your certificate is now available.</p>
      <a href="${certificateUrl}">Download Certificate</a>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

exports.sendAssignmentSubmissionEmail = async (email, instructorName, studentName, courseName) => {
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'New Assignment Submission - Course Planner',
    html: `
      <h2>New Assignment Submission</h2>
      <p>Hi ${instructorName},</p>
      <p>${studentName} has submitted an assignment in ${courseName}.</p>
      <p>Please review and provide feedback.</p>
      <a href="${process.env.CLIENT_URL}/assignments">View Assignment</a>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

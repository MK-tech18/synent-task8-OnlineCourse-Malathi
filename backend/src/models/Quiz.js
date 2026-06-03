const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide quiz title'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
    },
    questions: [
      {
        questionText: String,
        type: {
          type: String,
          enum: ['multiple_choice', 'true_false', 'short_answer'],
        },
        options: [String],
        correctAnswer: String,
        points: { type: Number, default: 1 },
      },
    ],
    totalPoints: {
      type: Number,
      required: true,
    },
    passingScore: {
      type: Number,
      default: 60,
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    attempts: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        score: Number,
        answers: [String],
        attemptedAt: Date,
        timeTaken: Number, // in seconds
      },
    ],
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quiz', quizSchema);

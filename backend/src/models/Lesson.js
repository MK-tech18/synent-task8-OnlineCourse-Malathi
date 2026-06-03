const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide lesson title'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    section: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Section',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    videoUrl: {
      type: String,
      default: null,
    },
    videoDuration: {
      type: Number, // in seconds
      default: 0,
    },
    resources: [
      {
        type: String, // file paths or URLs
      },
    ],
    content: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      required: true,
    },
    isPreview: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lesson', lessonSchema);

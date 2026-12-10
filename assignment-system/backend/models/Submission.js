const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  fileUrl: { type: String, required: true, trim: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Evaluated'],
    default: 'Pending',
    required: true
  },
  marks: { type: Number, min: 0, max: 100 }
}, { timestamps: true, optimisticConcurrency: true });

module.exports = mongoose.model('Submission', submissionSchema);

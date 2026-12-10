const Submission = require('../models/Submission');

async function createSubmission(req, res, next) {
  try {
    const { title, subject, fileUrl } = req.body;
    const submission = await Submission.create({
      title, subject, fileUrl, studentId: req.user._id
    });
    res.status(201).json(submission);
  } catch (error) {
    next(error);
  }
}

async function listSubmissions(req, res, next) {
  try {
    const filter = req.user.role === 'student' ? { studentId: req.user._id } : {};
    const submissions = await Submission.find(filter)
      .populate('studentId', 'name')
      .sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    next(error);
  }
}

// All routes with an ID check ownership before reading or changing the record.
async function loadSubmission(req, res, next) {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    if (req.user.role === 'student' && !submission.studentId.equals(req.user._id)) {
      return res.status(403).json({ message: 'You can only access your own submissions' });
    }
    req.submission = submission;
    next();
  } catch (error) {
    next(error);
  }
}

async function getSubmission(req, res, next) {
  try {
    await req.submission.populate('studentId', 'name');
    res.json(req.submission);
  } catch (error) {
    next(error);
  }
}

async function editSubmission(req, res, next) {
  try {
    const submission = req.submission;
    submission.title = req.body.title;
    submission.subject = req.body.subject;
    submission.fileUrl = req.body.fileUrl;
    if (submission.status === 'Evaluated') {
      submission.status = 'Pending';
      submission.marks = undefined;
    }
    await submission.save();
    res.json(submission);
  } catch (error) {
    next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const submission = req.submission;
    const { status, marks } = req.body;
    if (status !== undefined) submission.status = status;
    if (marks !== undefined) {
      submission.marks = marks;
    } else if (status !== 'Evaluated') {
      submission.marks = undefined;
    }
    await submission.save();
    res.json(submission);
  } catch (error) {
    next(error);
  }
}

async function deleteSubmission(req, res, next) {
  try {
    await req.submission.deleteOne();
    res.json({ message: 'Submission deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createSubmission, listSubmissions, loadSubmission, getSubmission,
  editSubmission, updateStatus, deleteSubmission
};

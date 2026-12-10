const mongoose = require('mongoose');
const Submission = require('../models/Submission');

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function onlyFields(body, fields) {
  return body && !Array.isArray(body) && Object.keys(body).every(key => fields.includes(key));
}

function validateAuth(req, res, next) {
  const registering = req.route.path === '/register';
  const fields = registering ? ['name', 'email', 'password'] : ['email', 'password'];
  if (!onlyFields(req.body, fields) || !fields.every(key => hasText(req.body[key]))) {
    return res.status(400).json({ message: 'Provide only ' + fields.join(', ') });
  }
  req.body.email = req.body.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)) {
    return res.status(400).json({ message: 'Enter a valid email' });
  }
  // bcrypt uses at most 72 bytes of a password.
  if (Buffer.byteLength(req.body.password) > 72) {
    return res.status(400).json({ message: 'Password exceeds 72 bytes' });
  }
  next();
}

function validateId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ message: 'Invalid submission ID' });
  }
  next();
}

function validateSubmission(req, res, next) {
  const fields = ['title', 'subject', 'fileUrl'];
  if (!onlyFields(req.body, fields) || !fields.every(key => hasText(req.body[key]))) {
    return res.status(400).json({ message: 'Provide only title, subject and fileUrl' });
  }
  const link = req.body.fileUrl.trim();
  if (!/^https?:\/\/[^/\s\\][^\s\\]*$/i.test(link) || !URL.canParse(link)) {
    return res.status(400).json({ message: 'Enter a valid HTTP or HTTPS file URL' });
  }
  next();
}

function validateEvaluation(req, res, next) {
  if (!onlyFields(req.body, ['status', 'marks'])) {
    return res.status(400).json({ message: 'Only status and marks can be updated' });
  }
  const { status, marks } = req.body;
  if (status === undefined && marks === undefined) {
    return res.status(400).json({ message: 'Provide status or marks' });
  }
  if (status !== undefined && !Submission.schema.path('status').enumValues.includes(status)) {
    return res.status(400).json({ message: 'Choose Pending, Under Review or Evaluated' });
  }
  if (marks !== undefined && (typeof marks !== 'number' || marks < 0 || marks > 100)) {
    return res.status(400).json({ message: 'Marks must be a number from 0 to 100' });
  }
  next();
}

module.exports = { validateAuth, validateId, validateSubmission, validateEvaluation };

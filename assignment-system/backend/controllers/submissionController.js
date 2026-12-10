const Submission = require('../models/Submission');

async function createSubmission(req, res, next) {
  try { res.status(201).json(await Submission.create(req.body, req.user._id)); }
  catch (error) { next(error); }
}
async function listSubmissions(req, res, next) {
  try { res.json(await Submission.list(req.user.role === 'student' ? req.user._id : null)); }
  catch (error) { next(error); }
}
async function loadSubmission(req, res, next) {
  try {
    const submission = await Submission.find(req.params.id);
    if (!submission) return res.status(404).json({ message: 'Submission not found' });
    if (req.user.role === 'student' && submission.studentId._id !== req.user._id) {
      return res.status(403).json({ message: 'You can only access your own submissions' });
    }
    req.submission = submission;
    next();
  } catch (error) { next(error); }
}
function getSubmission(req, res) { res.json(req.submission); }

async function editSubmission(req, res, next) {
  try {
    const saved = await Submission.edit(req.params.id, req.user._id, req.body);
    if (!saved) return res.status(404).json({ message: 'Submission not found' });
    res.json(saved);
  } catch (error) { next(error); }
}
async function updateStatus(req, res, next) {
  try {
    const saved = await Submission.evaluate(req.params.id, req.body);
    if (!saved) return res.status(404).json({ message: 'Submission not found' });
    res.json(saved);
  } catch (error) { next(error); }
}
async function deleteSubmission(req, res, next) {
  try {
    if (!await Submission.remove(req.params.id, req.user._id)) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.json({ message: 'Submission deleted' });
  } catch (error) { next(error); }
}
module.exports = { createSubmission, listSubmissions, loadSubmission, getSubmission, editSubmission, updateStatus, deleteSubmission };

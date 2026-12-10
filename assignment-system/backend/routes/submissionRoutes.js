const router = require('express').Router();
const { authenticate, requireRole } = require('../middleware/auth');
const { validateId, validateSubmission, validateEvaluation } = require('../middleware/validation');
const {
  createSubmission, listSubmissions, loadSubmission, getSubmission,
  editSubmission, updateStatus, deleteSubmission
} = require('../controllers/submissionController');

const student = requireRole('student');
const faculty = requireRole('faculty');

router.use(authenticate);
router.post('/', student, validateSubmission, createSubmission);
router.get('/', listSubmissions);
router.get('/:id', validateId, loadSubmission, getSubmission);
router.put('/:id', student, validateId, loadSubmission, validateSubmission, editSubmission);
router.patch('/:id/status', faculty, validateId, loadSubmission, validateEvaluation, updateStatus);
router.delete('/:id', student, validateId, loadSubmission, deleteSubmission);

module.exports = router;

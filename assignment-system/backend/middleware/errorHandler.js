function errorHandler(error, req, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email already registered' });
  }
  if (error.name === 'VersionError') {
    return res.status(409).json({ message: 'Submission changed. Refresh and try again.' });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON' });
  }
  if (error.name === 'ValidationError' || error.status === 413) {
    return res.status(400).json({ message: 'Invalid request data' });
  }
  console.error(error.message);
  res.status(500).json({ message: 'Internal server error' });
}

module.exports = errorHandler;

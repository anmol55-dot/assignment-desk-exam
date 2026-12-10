const router = require('express').Router();
const { register, login } = require('../controllers/authController');
const { validateAuth } = require('../middleware/validation');

router.post('/register', validateAuth, register);
router.post('/login', validateAuth, login);

module.exports = router;

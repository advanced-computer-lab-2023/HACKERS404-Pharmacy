// Routes/login.js
const express = require('express');
const router = express.Router();
const checkLogin = require('../controllers/logincontroller');

router.post('/', checkLogin);

module.exports = router;

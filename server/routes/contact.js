const express = require('express');
const Message = require('../models/Message');

const router = express.Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    errors.name = 'Enter your name (2 to 80 characters).';
  }
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 2000) {
    errors.message = 'Write a message (5 to 2000 characters).';
  }
  return errors;
}

router.post('/', async (req, res) => {
  const errors = validate(req.body || {});
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors });
  }
  try {
    const { name, email, message } = req.body;
    await Message.create({ name, email, message });
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Could not save message:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save your message. Try again later.' });
  }
});

module.exports = router;

const { validationResult } = require('express-validator');
const Contact = require('../models/Contact');

exports.submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { name, email, message } = req.body;
    await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Contact message received successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to submit contact request', error: error.message });
  }
};

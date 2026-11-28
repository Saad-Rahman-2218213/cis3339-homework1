// Converts database/validation errors into consistent JSON responses.
function sendError(res, err, duplicateMessage = 'Record already exists') {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join('. ') });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid identifier' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: duplicateMessage });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
}

module.exports = { sendError };

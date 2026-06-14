const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  subject: { type: String, required: true },
  body:    { type: String, required: true },
  notes:   { type: String, default: '' },
  createdAt:{ type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema);

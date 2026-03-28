const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  ip: { type: String },
  userAgent: { type: String },
  page: { type: String, default: 'home' },
  visitedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Visitor', visitorSchema);

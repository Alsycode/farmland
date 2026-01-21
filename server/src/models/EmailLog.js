// src/models/EmailLog.js
const mongoose = require('mongoose');

const EmailLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  type: { type: String, enum: ['fiveDayReminder', 'oneDayReminder'], required: true },
  sentAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['queued', 'sent', 'failed'], default: 'queued' },
  error: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('EmailLog', EmailLogSchema);
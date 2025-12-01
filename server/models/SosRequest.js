const mongoose = require('mongoose');

const SosRequestSchema = new mongoose.Schema({
  externalId: { type: String, unique: true, sparse: true },
  title: String,
  description: String,
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  status: { type: String, default: 'open' },
  image: String, 
  location: {
    type: { type: String, default: 'Point' }, 
    coordinates: [Number] 
  },
  timestamp: { type: Date, default: Date.now }
});

SosRequestSchema.index({ location: '2dsphere' });


SosRequestSchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 });


module.exports = mongoose.model('SosRequest', SosRequestSchema);
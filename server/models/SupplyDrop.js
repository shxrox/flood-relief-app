const mongoose = require('mongoose');

const SupplyDropSchema = new mongoose.Schema({
  externalId: { type: String, unique: true },
  type: String,
  description: String,
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  },

  timestamp: { type: Date, default: Date.now }
});

SupplyDropSchema.index({ location: '2dsphere' });


SupplyDropSchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 });


module.exports = mongoose.model('SupplyDrop', SupplyDropSchema);
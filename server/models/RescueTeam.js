const mongoose = require('mongoose');

const RescueTeamSchema = new mongoose.Schema({
  externalId: { type: String, unique: true },
  name: String,
  status: { type: String, enum: ['idle', 'moving', 'busy'], default: 'idle' },
  vehicleType: { type: String, default: 'General' },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  },
 
  timestamp: { type: Date, default: Date.now } 
});

RescueTeamSchema.index({ location: '2dsphere' });


RescueTeamSchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 });


module.exports = mongoose.model('RescueTeam', RescueTeamSchema);
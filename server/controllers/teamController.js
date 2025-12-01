const RescueTeam = require('../models/RescueTeam');
const SosRequest = require('../models/SosRequest');


exports.getAllTeams = async (req, res) => {
  try {
    const teams = await RescueTeam.find();
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.dispatchTeam = async (req, res) => {
  const { sosId } = req.body;
  try {
    const sos = await SosRequest.findById(sosId);
    if (!sos) return res.status(404).json({ message: "SOS not found" });


    const nearestTeam = await RescueTeam.findOne({
      status: 'idle',
      location: { $near: { $geometry: sos.location, $maxDistance: 50000 } }
    });

    if (nearestTeam) {
      nearestTeam.status = 'busy';
      await nearestTeam.save();
      sos.status = 'assigned';
      await sos.save();
      res.json({ success: true, message: `Dispatching ${nearestTeam.name}`, team: nearestTeam, sos: sos });
    } else {
      res.json({ success: false, message: 'No available teams nearby!' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
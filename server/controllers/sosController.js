const SosRequest = require('../models/SosRequest');


exports.getAllSos = async (req, res) => {
  try {
    const requests = await SosRequest.find().sort({ timestamp: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.createSos = async (req, res) => {
  try {
    const { description, severity, location } = req.body;
    
    const newSos = new SosRequest({
      title: "Manual Alert", 
      description,
      severity,
      location, 
      status: 'open',
      timestamp: new Date()
    });

    const savedSos = await newSos.save();
    res.status(201).json(savedSos);
  } catch (error) {
    console.error("Error creating SOS:", error);
    res.status(500).json({ message: "Failed to save SOS" });
  }
};
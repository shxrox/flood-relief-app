const SupplyDrop = require('../models/SupplyDrop');

exports.getAllSupplies = async (req, res) => {
  try {
    const supplies = await SupplyDrop.find();
    res.json(supplies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
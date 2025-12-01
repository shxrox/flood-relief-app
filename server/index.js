require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const sosController = require('./controllers/sosController');
const teamController = require('./controllers/teamController');
const supplyController = require('./controllers/supplyController');


const syncExternalData = require('./utils/syncService');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.set('strictQuery', false);
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    syncExternalData(); 
  })
  .catch(err => console.error('❌ DB Error:', err.message));


app.get('/api/sos', sosController.getAllSos);
app.post('/api/sos', sosController.createSos); 

app.get('/api/teams', teamController.getAllTeams);
app.post('/api/dispatch', teamController.dispatchTeam);

app.get('/api/supplies', supplyController.getAllSupplies);


setInterval(syncExternalData, 60000); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
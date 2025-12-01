const axios = require('axios');
const SosRequest = require('../models/SosRequest');
const RescueTeam = require('../models/RescueTeam');
const SupplyDrop = require('../models/SupplyDrop');

const PUBLIC_API_URL = 'https://cynwvkagfmhlpsvkparv.supabase.co/functions/v1/public-data-api';


function analyzePriority(text) {
  if (!text) return 'medium';
  const lowerText = text.toLowerCase();
  
  const criticalWords = ['trapped', 'pregnant', 'baby', 'child', 'bleeding', 'fire', 'chest pain', 'unconscious'];
  const highWords = ['elderly', 'sick', 'roof', 'water rising', 'no food'];

  for (let word of criticalWords) if (lowerText.includes(word)) return 'critical';
  for (let word of highWords) if (lowerText.includes(word)) return 'high';
  
  return 'medium';
}


async function syncExternalData() {
  console.log('🔄 Syncing Data...');
  try {
   
    const reqRes = await axios.get(`${PUBLIC_API_URL}?type=requests`);
    for (const item of reqRes.data.requests || []) {
      if (item.longitude && item.latitude) {
    
        const aiSeverity = analyzePriority(item.additional_notes || item.assistance_types?.join(' '));
        
        await SosRequest.findOneAndUpdate(
          { externalId: item.id },
          {
            externalId: item.id,
            title: `Help: ${item.assistance_types?.join(', ') || 'General'}`,
            description: item.additional_notes,
            severity: item.urgency === 'emergency' ? 'critical' : aiSeverity,
            location: { type: 'Point', coordinates: [item.longitude, item.latitude] },
        
            timestamp: Date.now() 
          }, { upsert: true }
        );
      }
    }


    const conRes = await axios.get(`${PUBLIC_API_URL}?type=contributions`);
    for (const item of conRes.data.contributions || []) {
      const services = item.services_types || [];
      
   
      if (services.includes('Transportation') || services.includes('Medical') || services.includes('Rescue')) {
        let vType = services.includes('Medical') ? 'Medical Team' : 'Rescue Unit';
        await RescueTeam.findOneAndUpdate(
          { externalId: item.id },
          {
            externalId: item.id,
            name: item.full_name,
            vehicleType: vType,
            status: item.status === 'available' ? 'idle' : 'busy',
            location: { type: 'Point', coordinates: [item.longitude, item.latitude] },
           
            timestamp: Date.now() 
          }, { upsert: true }
        );
      }


      if (services.includes('Food') || services.includes('Water') || services.includes('Clothing')) {
        await SupplyDrop.findOneAndUpdate(
          { externalId: item.id },
          {
            externalId: item.id,
            type: services.includes('Food') ? 'Food Pack' : 'Water/Essentials',
            description: item.additional_notes,
            location: { type: 'Point', coordinates: [item.longitude, item.latitude] },

            timestamp: Date.now() 
          }, { upsert: true }
        );
      }
    }
    console.log('✅ Sync Complete');
  } catch (error) {
    console.error('❌ Sync Error:', error.message);
  }
}

module.exports = syncExternalData;
import React, { useState } from 'react';
import axios from 'axios';

const ReportForm = ({ onRefresh }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ description: '', severity: 'high', lat: '', lng: '' });

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setFormData({ ...formData, lat: position.coords.latitude, lng: position.coords.longitude });
        alert("📍 Location Detected!");
      });
    } else {
      alert("Geolocation not supported");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/sos', {
        description: formData.description,
        severity: formData.severity,
        location: { coordinates: [parseFloat(formData.lng), parseFloat(formData.lat)] }
      });
      
      alert("✅ SOS Sent! Help is on the way.");
      setIsOpen(false);
      onRefresh(); 
    } catch (err) {
      alert("Error sending SOS: " + err.message);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full bg-linear-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold py-5 rounded-xl shadow-lg shadow-red-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 animate-pulse"
      >
        <span className="text-2xl">🚨</span> 
        <span className="tracking-wide">REPORT EMERGENCY</span>
      </button>
    );
  }

  return (
    <div className="bg-red-50 p-5 rounded-xl border border-red-100 shadow-inner">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-red-800 flex items-center gap-2">⚠️ New Incident</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea 
          className="w-full p-3 border border-red-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:outline-none transition resize-none" 
          placeholder="Describe the situation clearly..."
          rows="3"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
          required
        />
        
        <div className="relative">
           <select 
             className="w-full p-3 border border-red-200 rounded-lg text-sm bg-white appearance-none focus:ring-2 focus:ring-red-500 focus:outline-none"
             value={formData.severity}
             onChange={e => setFormData({...formData, severity: e.target.value})}
           >
             <option value="critical">🔴 Critical (Life Threatening)</option>
             <option value="high">🟠 High (Flooding)</option>
             <option value="medium">🔵 Medium (Supplies/Medical)</option>
           </select>
           <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-red-700">▼</div>
        </div>

        <div className="flex gap-2">
            <div className="flex-1 flex gap-2">
                <input 
                  type="number" step="any" placeholder="Latitude" 
                  className="w-full p-3 border border-red-200 rounded-lg text-xs bg-white focus:outline-none focus:border-red-400" 
                  value={formData.lat} onChange={e => setFormData({...formData, lat: e.target.value})} required 
                />
                <input 
                  type="number" step="any" placeholder="Longitude" 
                  className="w-full p-3 border border-red-200 rounded-lg text-xs bg-white focus:outline-none focus:border-red-400" 
                  value={formData.lng} onChange={e => setFormData({...formData, lng: e.target.value})} required 
                />
            </div>
            <button type="button" onClick={getLocation} className="bg-white border border-red-200 text-red-600 px-4 rounded-lg hover:bg-red-50 transition" title="Get My Location">📍</button>
        </div>

        <div className="flex gap-3 pt-2">
            <button type="submit" className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold text-sm shadow-md transition-colors">SEND ALERT</button>
            <button type="button" onClick={() => setIsOpen(false)} className="px-5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;
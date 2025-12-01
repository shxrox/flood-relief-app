import React, { useState, useEffect } from 'react';
import axios from 'axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import DisasterMap from './components/Map/DisasterMap';
import StatsGrid from './components/Sidebar/StatsGrid';
import AnalyticsChart from './components/Sidebar/AnalyticsChart';
import LiveFeed from './components/Sidebar/LiveFeed';
import ReportForm from './components/Sidebar/ReportForm';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow });

function App() {
  const [sosRequests, setSosRequests] = useState([]);
  const [rescueTeams, setRescueTeams] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [activeDispatches, setActiveDispatches] = useState([]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const fetchData = async () => {
    try {
      const sosRes = await axios.get('http://localhost:5000/api/sos');
      const teamsRes = await axios.get('http://localhost:5000/api/teams');
      const supplyRes = await axios.get('http://localhost:5000/api/supplies');
      setSosRequests(sosRes.data);
      setRescueTeams(teamsRes.data);
      setSupplies(supplyRes.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleDispatch = async (sosId) => {
    try {
      const response = await axios.post('http://localhost:5000/api/dispatch', { sosId });
      if (response.data.success) {
        setTimeout(() => {
            alert(`🚑 SMS SENT TO VICTIM:\n\n"Hold tight! Team ${response.data.team.name} has been dispatched to your location."`);
        }, 100);

        const teamLoc = response.data.team.location.coordinates;
        const sosLoc = response.data.sos.location.coordinates;
        setActiveDispatches(prev => [...prev, { id: Date.now(), positions: [[teamLoc[1], teamLoc[0]], [sosLoc[1], sosLoc[0]]] }]);
        fetchData();
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Dispatch failed: " + error.message);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden relative">
      
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="absolute top-4 left-4 z-9999 md:hidden bg-white p-2 rounded-lg shadow-lg border border-slate-200 text-slate-700 active:scale-95 transition-transform"
      >
        {isSidebarOpen ? '✖ Close' : '☰ Menu'}
      </button>

      <aside 
        className={`
          fixed inset-y-0 left-0 z-1000 w-full md:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col border-r border-slate-200
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:relative md:translate-x-0'}
        `}
      >
        <div className="p-5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            FloodOps<span className="text-blue-600">Center</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">Emergency Response Dashboard</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
          <ReportForm onRefresh={fetchData} />
          <StatsGrid sosRequests={sosRequests} rescueTeams={rescueTeams} />
          <AnalyticsChart sosRequests={sosRequests} />
          <LiveFeed sosRequests={sosRequests} />
        </div>
      </aside>

      <main className="flex-1 relative z-0 h-full w-full">
        <DisasterMap 
          sosRequests={sosRequests}
          rescueTeams={rescueTeams}
          supplies={supplies}
          activeDispatches={activeDispatches}
          onDispatch={handleDispatch}
        />
      </main>

    </div>
  );
}

export default App;
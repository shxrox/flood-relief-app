import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, CircleMarker, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import * as turf from '@turf/turf';
import { sosIcon, teamIcon, supplyIcon, floodZones } from '../utils/mapIcons.js'; 

const DisasterMap = ({ sosRequests, rescueTeams, supplies, activeDispatches, onDispatch }) => {
  return (
    <div className="h-full w-full relative">
      <MapContainer center={[6.9271, 79.8612]} zoom={12} className="h-full w-full outline-none">
        
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Street View">
            <TileLayer 
              attribution='&copy; OpenStreetMap' 
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="🌑 Night Ops">
            <TileLayer 
              attribution='&copy; CartoDB' 
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" 
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="🛰️ Satellite">
            <TileLayer 
              attribution='&copy; Esri' 
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        {floodZones.map((zone, idx) => (
          <Polygon key={idx} positions={zone.positions} pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.3, weight: 1 }} />
        ))}

        {sosRequests.map((req) => (
            <CircleMarker 
                key={`heat-${req._id}`} center={[req.location.coordinates[1], req.location.coordinates[0]]} radius={30} 
                pathOptions={{ color: 'transparent', fillColor: req.severity === 'critical' ? '#ef4444' : '#f97316', fillOpacity: 0.2 }} 
            />
        ))}

        {sosRequests.map((request) => {
          const [lng, lat] = request.location.coordinates;
          return (
            <Marker key={request._id} position={[lat, lng]} icon={sosIcon} opacity={request.status === 'assigned' ? 0.6 : 1}>
              <Popup className="custom-popup">
                <div className="p-1 min-w-[200px]">
                  <h3 className={`font-bold text-sm mb-2 pb-1 border-b flex justify-between items-center ${request.severity === 'critical' ? 'text-red-600 border-red-100' : 'text-orange-600 border-orange-100'}`}>
                    <span>{request.severity.toUpperCase()} ALERT</span>
                    <span className="text-[10px] bg-slate-100 px-1 rounded text-slate-500">#{request._id.slice(-4)}</span>
                  </h3>
                  <p className="text-sm mb-3 text-slate-600 leading-snug">{request.description}</p>
                  {request.status === 'open' ? (
                    <button onClick={() => onDispatch(request._id)} className="w-full bg-blue-600 text-white text-xs font-bold py-2 px-3 rounded shadow hover:bg-blue-700 transition active:scale-95">
                      🚀 DISPATCH TEAM
                    </button>
                  ) : (
                    <div className="text-center text-emerald-600 font-bold text-xs border border-emerald-200 bg-emerald-50 p-2 rounded shadow-sm">
                       ✓ HELP INBOUND
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {rescueTeams.map((team) => {
            const [lng, lat] = team.location.coordinates;
            return <Marker key={team._id} position={[lat, lng]} icon={teamIcon}><Popup className="font-bold text-blue-600">{team.name}</Popup></Marker>
        })}

        {supplies.map((supply) => {
            const [lng, lat] = supply.location.coordinates;
            return <Marker key={supply._id} position={[lat, lng]} icon={supplyIcon}><Popup className="font-bold text-amber-600">{supply.type}</Popup></Marker>
        })}

        {activeDispatches.map((dispatch) => {
          const start = dispatch.positions[0]; 
          const end = dispatch.positions[1];   
          const from = turf.point([start[1], start[0]]); 
          const to = turf.point([end[1], end[0]]);
          const distance = turf.distance(from, to, {units: 'kilometers'});

          return (
            <React.Fragment key={dispatch.id}>
              <Polyline positions={dispatch.positions} color="#3b82f6" dashArray="8, 8" weight={4} opacity={0.8} />
              <Marker position={start} icon={new L.DivIcon({ className: '', html: `<div style="background: #0f172a; color: white; padding: 4px 8px; border-radius: 6px; font-weight: 700; border: 2px solid #3b82f6; font-size: 11px; white-space: nowrap; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">${distance.toFixed(1)} km</div>` })} />
            </React.Fragment>
          )
        })}
        
        <div className="leaflet-bottom leaflet-right m-4 md:m-6 z-999">
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-slate-200 text-xs space-y-2.5 min-w-[140px]">
            <div className="font-extrabold text-slate-400 uppercase tracking-widest text-[10px] border-b pb-1 mb-1">Live Legend</div>
            <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 bg-red-500 rounded-full shadow ring-2 ring-red-100"></span> SOS Request</div>
            <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow ring-2 ring-emerald-100"></span> Rescue Team</div>
            <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 bg-amber-500 rounded-full shadow ring-2 ring-amber-100"></span> Supplies</div>
            <div className="flex items-center gap-2.5"><span className="w-2.5 h-2.5 bg-blue-500/50 rounded-sm border border-blue-500"></span> Flood Zone</div>
          </div>
        </div>

      </MapContainer>
    </div>
  );
};

export default DisasterMap;
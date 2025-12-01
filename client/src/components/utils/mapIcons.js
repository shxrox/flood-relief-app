
import L from 'leaflet';

// 1. SOS Icon (Red)
export const sosIcon = new L.DivIcon({
  className: '',
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.3));"><path d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"/></svg>`,
  iconSize: [32, 32], iconAnchor: [8, 32], popupAnchor: [4, -34]
});

// 2. Team Icon (Green)
export const teamIcon = new L.DivIcon({
  className: '',
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="#22c55e" stroke="#14532d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.3));"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>`,
  iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -20]
});

// 3. Supply Icon (Yellow/Orange)
export const supplyIcon = new L.DivIcon({
  className: '',
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="#f59e0b" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.3));"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -15]
});

// Static Flood Zones Data
export const floodZones = [
  { color: 'red', positions: [[6.935, 79.855], [6.930, 79.865], [6.920, 79.860], [6.925, 79.850]] },
];
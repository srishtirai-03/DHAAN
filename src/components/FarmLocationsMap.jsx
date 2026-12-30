import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/**
 * Real Leaflet + OpenStreetMap viewer for registered farm GPS parcels.
 */
export default function FarmLocationsMap({ farms = [], selectedFarmId, onSelectFarm, onPickCoords }) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return undefined;
    const initialLat = farms[0]?.lat || 22.86;
    const initialLng = farms[0]?.lng || 75.94;
    const map = L.map(ref.current, { center: [initialLat, initialLng], zoom: farms.length ? 8 : 5, scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    if (onPickCoords) {
      map.on('click', (e) => {
        onPickCoords(Number(e.latlng.lat.toFixed(4)), Number(e.latlng.lng.toFixed(4)));
      });
    }

    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);
    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    if (farms.length === 0) return;

    const bounds = [];
    farms.forEach((f) => {
      const lat = Number(f.lat);
      const lng = Number(f.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      bounds.push([lat, lng]);
      const isSelected = f.id === selectedFarmId;
      const color =
        f.verificationStatus === 'Discrepancy Flagged'
          ? '#7D4447'
          : f.verificationStatus === 'Verified'
          ? '#4F7F2B'
          : '#8DBB55';
      const marker = L.circleMarker([lat, lng], {
        radius: isSelected ? 10 : 7,
        fillColor: color,
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 0.92,
      });
      marker.bindPopup(
        `<div style="font-family:Noto Sans,sans-serif;font-size:12px;">
          <strong style="color:#24451F;">${f.name}</strong><br/>
          <span>Parcel: ${f.parcelId}</span><br/>
          <span>Crop: ${f.crop} (${f.areaHa} Ha)</span><br/>
          <span>Status: <strong>${f.verificationStatus}</strong></span>
        </div>`
      );
      marker.on('click', () => onSelectFarm?.(f.id));
      layer.addLayer(marker);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 });
    }
  }, [farms, selectedFarmId, onSelectFarm]);

  return (
    <div
      ref={ref}
      className="h-[300px] sm:h-[340px] w-full rounded-xl border border-[#C8D3A8] overflow-hidden z-0"
      aria-label="Interactive OpenStreetMap showing registered farm GPS locations"
    />
  );
}

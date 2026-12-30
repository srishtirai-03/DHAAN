import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, MapPin } from 'lucide-react';
import { INDIA_STATES_INFO, STATE_STATUS_COLORS } from '../data/dashboardData';
import { STATE_SCHEME_AVAILABILITY } from '../data/rwbcisData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

/**
 * Real interactive Leaflet + OpenStreetMap map displaying authentic Indian
 * state and union territory boundaries loaded from /data/india-states.geojson
 * (36 modern states & UTs including Telangana, Ladakh, and Jammu & Kashmir).
 * Supports schemeFilter: 'PMFBY' | 'RWBCIS' | 'Both'.
 */
export default function IndiaCoverageMap({
  selectedState = 'All States',
  statusFilter = 'All',
  schemeFilter = 'Both',
  onSelectState,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const geoLayerRef = useRef(null);
  const markerLayerRef = useRef(null);
  const [geoData, setGeoData] = useState(null);
  const [loadError, setLoadError] = useState('');

  const rwMap = useMemo(() => {
    const m = {};
    STATE_SCHEME_AVAILABILITY.forEach((s) => {
      m[s.state.toLowerCase()] = s;
    });
    return m;
  }, []);

  const stateInfoMap = useMemo(() => {
    const map = {};
    INDIA_STATES_INFO.forEach((s) => {
      map[s.name.toLowerCase()] = s;
    });
    return map;
  }, []);

  const selectedInfo = useMemo(() => {
    if (!selectedState || selectedState === 'All States') return null;
    return stateInfoMap[selectedState.toLowerCase()] || null;
  }, [selectedState, stateInfoMap]);

  // Load real Indian state GeoJSON boundaries
  useEffect(() => {
    let active = true;
    fetch('/data/india-states.geojson')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load geographical boundaries.');
        return res.json();
      })
      .then((data) => {
        if (active) setGeoData(data);
      })
      .catch((err) => {
        if (active) setLoadError(err.message || 'Unable to load map boundary data.');
      });
    return () => {
      active = false;
    };
  }, []);

  // Initialize Leaflet map with OpenStreetMap base tiles
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: [22.8, 82.0],
      zoom: 5,
      minZoom: 4,
      maxZoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    markerLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      geoLayerRef.current = null;
      markerLayerRef.current = null;
    };
  }, []);

  // Render real GeoJSON state boundaries + markers whenever data or filters change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !geoData) return;

    if (geoLayerRef.current) {
      map.removeLayer(geoLayerRef.current);
      geoLayerRef.current = null;
    }
    if (markerLayerRef.current) {
      markerLayerRef.current.clearLayers();
    }

    const resolveName = (feature) =>
      feature?.properties?.st_nm ||
      feature?.properties?.NAME_1 ||
      feature?.properties?.name ||
      '';

    const geoLayer = L.geoJSON(geoData, {
      style: (feature) => {
        const name = resolveName(feature);
        const info = stateInfoMap[name.toLowerCase()];
        const rwInfo = rwMap[name.toLowerCase()];
        const status = info?.status || 'Non-Participating';

        let fillColor = (STATE_STATUS_COLORS[status] || STATE_STATUS_COLORS['Non-Participating']).fill;
        if (schemeFilter === 'RWBCIS') {
          const rwStr = rwInfo?.rwbcis || 'Notification Data Unavailable';
          if (rwStr.includes('WINDS')) fillColor = '#8DBB55';
          else if (rwStr === 'Non-Participating') fillColor = '#C8D3A8';
          else fillColor = '#C8D3A8';
        }

        const matchesFilter = statusFilter === 'All' || status === statusFilter;
        const isSelected = selectedState === name;

        return {
          fillColor,
          color: isSelected ? '#24451F' : '#FFFFFF',
          weight: isSelected ? 2.8 : 1.1,
          fillOpacity: !matchesFilter ? 0.14 : isSelected ? 0.72 : 0.48,
        };
      },
      onEachFeature: (feature, layer) => {
        const name = resolveName(feature);
        const info = stateInfoMap[name.toLowerCase()];
        const rwInfo = rwMap[name.toLowerCase()];
        const status = info?.status || 'Non-Participating';
        const statusLabel = STATE_STATUS_COLORS[status]?.label || status;
        const rwLabel = rwInfo?.rwbcis || 'Notification Data Unavailable';

        layer.bindTooltip(
          `<div style="font-family:Noto Sans,sans-serif;font-size:12px;">
            <strong style="color:#24451F;">${name}</strong><br/>
            <span>PMFBY: ${statusLabel}</span><br/>
            <span>RWBCIS: ${rwLabel}</span>
          </div>`,
          { sticky: true }
        );

        layer.on({
          mouseover: (e) => {
            if (selectedState !== name) {
              e.target.setStyle({ weight: 2.2, fillOpacity: 0.7 });
            }
          },
          mouseout: (e) => {
            geoLayer.resetStyle(e.target);
          },
          click: () => {
            onSelectState?.(selectedState === name ? 'All States' : name);
            try {
              map.fitBounds(layer.getBounds(), { padding: [40, 40], maxZoom: 7 });
            } catch {
              // ignore invalid bounds
            }
          },
        });
      },
    }).addTo(map);

    geoLayerRef.current = geoLayer;

    // Add interactive capital location markers for matching states
    INDIA_STATES_INFO.filter(
      (s) => statusFilter === 'All' || s.status === statusFilter
    ).forEach((s) => {
      const isSelected = selectedState === s.name;
      const colors = STATE_STATUS_COLORS[s.status] || STATE_STATUS_COLORS['Non-Participating'];
      const marker = L.circleMarker([s.lat, s.lng], {
        radius: isSelected ? 7 : 4.5,
        fillColor: isSelected ? '#8DBB55' : colors.fill,
        color: '#FFFFFF',
        weight: isSelected ? 2 : 1.2,
        fillOpacity: 0.95,
      });

      marker.bindPopup(
        `<div style="font-family:Noto Sans,sans-serif;font-size:12px;line-height:1.45;min-width:190px;">
          <strong style="color:#24451F;font-size:13px;">${s.name}</strong><br/>
          <span style="display:inline-block;margin:4px 0;padding:1px 6px;border-radius:4px;background:#F5E9B5;color:#24451F;font-weight:600;font-size:11px;">${STATE_STATUS_COLORS[s.status]?.label || s.status}</span><br/>
          <span style="color:#4D6648;">${s.notes}</span><br/>
          <a href="${OFFICIAL_LINKS.stateWiseReport}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;color:#4F7F2B;font-weight:600;text-decoration:underline;">View official state report ↗</a>
        </div>`
      );

      marker.on('click', () => {
        onSelectState?.(s.name);
      });

      markerLayerRef.current.addLayer(marker);
    });

    // Reset zoom when clearing selection
    if (selectedState === 'All States') {
      map.setView([22.8, 82.0], 5);
    }
  }, [geoData, selectedState, statusFilter, schemeFilter, stateInfoMap, rwMap, onSelectState]);

  const filteredList = useMemo(() => {
    return INDIA_STATES_INFO.filter(
      (s) => statusFilter === 'All' || s.status === statusFilter
    );
  }, [statusFilter]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Real Leaflet + OSM Map */}
      <div className="lg:col-span-8">
        <div className="relative overflow-hidden rounded-xl border border-[#C8D3A8] bg-[#FFF8E5]">
          {loadError ? (
            <div className="flex h-[430px] items-center justify-center p-6 text-center text-sm text-[#7D4447]">
              {loadError}
            </div>
          ) : (
            <div
              ref={containerRef}
              className="h-[380px] sm:h-[460px] w-full z-0"
              aria-label="Interactive OpenStreetMap of India showing PMFBY state participation status"
            />
          )}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D6648]">
          <span>Interactive OpenStreetMap with 36 modern Indian State & UT boundaries. Drag to pan, use +/− to zoom, or click any state.</span>
          <div className="flex flex-wrap items-center gap-3">
            {Object.entries(STATE_STATUS_COLORS).map(([key, cfg]) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 rounded-sm border border-[#24451F]/30"
                  style={{ backgroundColor: cfg.fill }}
                  aria-hidden="true"
                />
                <span>{cfg.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Selected State Details & Accessible Selector */}
      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-5 h-5 text-[#4F7F2B] shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#4F7F2B]">
                Selected Region
              </p>
              <h3 className="text-base font-bold text-[#24451F]">
                {selectedInfo ? selectedInfo.name : 'All India (36 States & UTs)'}
              </h3>
              {selectedInfo ? (
                <div className="mt-2 space-y-2">
                  <span className="inline-flex rounded bg-white border border-[#C8D3A8] px-2 py-0.5 text-xs font-semibold text-[#24451F]">
                    {STATE_STATUS_COLORS[selectedInfo.status]?.label || selectedInfo.status}
                  </span>
                  <p className="text-xs leading-relaxed text-[#24451F]">{selectedInfo.notes}</p>
                  <p className="text-[11px] text-[#4D6648]">
                    Live district-level insured area, premium, and claims data are currently
                    unavailable on this interface. View verified live figures directly on the
                    official portal:
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={OFFICIAL_LINKS.stateWiseReport}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3E6621]"
                    >
                      <span>Official State Report</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectState?.('All States')}
                      className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-1.5 text-xs font-semibold text-[#24451F] hover:bg-[#FFF8E5]"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-1.5 text-xs leading-relaxed text-[#24451F]">
                  Click any state boundary on the map or choose from the list below to inspect
                  PMFBY participation status and open official state-wise reports.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#C8D3A8] bg-white overflow-hidden">
          <div className="border-b border-[#F5E9B5] bg-[#FFF8E5] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#4D6648]">
            States & Union Territories ({filteredList.length})
          </div>
          <ul className="max-h-[290px] overflow-y-auto divide-y divide-[#F5E9B5] portal-scroll">
            {filteredList.map((s) => {
              const isSelected = selectedState === s.name;
              const colors = STATE_STATUS_COLORS[s.status] || STATE_STATUS_COLORS['Non-Participating'];
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => onSelectState?.(isSelected ? 'All States' : s.name)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#F5E9B5] font-bold text-[#24451F]'
                        : 'text-[#24451F] hover:bg-[#FFF8E5]'
                    }`}
                  >
                    <span className="truncate">{s.name}</span>
                    <span
                      className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: s.status === 'Non-Participating' ? '#C8D3A8' : s.status === 'Rejoined' ? '#F5E9B5' : '#F5E9B5',
                        color: s.status === 'Non-Participating' ? '#4D6648' : s.status === 'Rejoined' ? '#8DBB55' : '#24451F',
                      }}
                    >
                      {colors.label.split(' ')[0]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

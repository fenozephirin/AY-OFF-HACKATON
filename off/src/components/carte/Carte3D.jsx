import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MAPBOX_TOKEN } from '../../constants/mapConfig';
import { Compass, RotateCcw, Eye } from 'lucide-react';
import soundService from '../../services/soundService';

mapboxgl.accessToken = MAPBOX_TOKEN;

export default function Carte3D({
  userPosition,
  centres,
  selectedCentre,
  onSelectCentre,
  itineraireCentre,
  mapContainerRef,
}) {
  const internalContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  const containerToUse = mapContainerRef || internalContainerRef;

  // Initialisation de la carte 3D
  useEffect(() => {
    if (!containerToUse.current) return;

    const map = new mapboxgl.Map({
      container: containerToUse.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [userPosition.longitude, userPosition.latitude],
      zoom: 15.5,
      pitch: 60, // Inclinaison 3D
      bearing: -17.6, // Orientation
      antialias: true,
    });

    map.on('load', () => {
      // Activer le layer 3D des bâtiments extrudés
      const layers = map.getStyle().layers;
      const labelLayerId = layers.find(
        (layer) => layer.type === 'symbol' && layer.layout['text-field']
      )?.id;

      if (!map.getLayer('3d-buildings')) {
        map.addLayer(
          {
            id: '3d-buildings',
            source: 'composite',
            'source-layer': 'building',
            filter: ['==', 'extrude', 'true'],
            type: 'fill-extrusion',
            minzoom: 14,
            paint: {
              'fill-extrusion-color': 'var(--color-bg)',
              'fill-extrusion-height': ['get', 'height'],
              'fill-extrusion-base': ['get', 'min_height'],
              'fill-extrusion-opacity': 0.85,
            },
          },
          labelLayerId
        );
      }
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');
    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  // Mettre à jour les marqueurs 3D
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    centres.forEach((centre) => {
      const el = document.createElement('div');
      const isSelected = selectedCentre?.id_centre === centre.id_centre;

      el.className = `group cursor-pointer flex flex-col items-center transition-all duration-500 ${
        isSelected ? 'scale-125 z-30' : 'hover:scale-110 z-10'
      }`;

      el.innerHTML = `
        <div className="bg-[#2563eb] text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-lg mb-1 whitespace-nowrap border border-white">
          ${centre.nom}
        </div>
        <div className="w-5 h-12 bg-gradient-to-t from-[#1d4ed8] to-[#2563eb] rounded-t-full shadow-2xl border-2 border-white animate-bounce-slow" />
      `;

      el.addEventListener('click', () => {
        soundService.playClick();
        onSelectCentre(centre);

        // FlyTo 3D autour du bâtiment
        map.flyTo({
          center: [centre.longitude, centre.latitude],
          zoom: 16.5,
          pitch: 65,
          bearing: (map.getBearing() + 45) % 360,
          duration: 2000,
          essential: true,
        });
      });

      const marker = new mapboxgl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([centre.longitude, centre.latitude])
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [centres, selectedCentre, onSelectCentre]);

  // Commandes 3D : Reset / Nord / Top-down
  const handleResetView = () => {
    soundService.playClick();
    mapRef.current?.flyTo({
      center: [userPosition.longitude, userPosition.latitude],
      zoom: 15.5,
      pitch: 60,
      bearing: -17.6,
    });
  };

  const handleSetNorth = () => {
    soundService.playClick();
    mapRef.current?.resetNorthPitch();
  };

  const handleTopDownView = () => {
    soundService.playClick();
    mapRef.current?.easeTo({ pitch: 0, bearing: 0 });
  };

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-inner">
      <div ref={containerToUse} className="w-full h-full" />

      {/* Contrôles d'orientation 3D flottants */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl shadow-xl border border-[#2563eb]/30">
        <button
          onClick={handleResetView}
          className="p-2 rounded-xl text-gray-700 hover:bg-[#2563eb]/10 hover:text-[#1d4ed8] font-bold text-xs flex items-center gap-1 transition-colors"
          title="Réinitialiser la vue 3D"
        >
          <RotateCcw className="w-4 h-4 text-[#2563eb]" />
          <span>Reset Vue</span>
        </button>

        <button
          onClick={handleSetNorth}
          className="p-2 rounded-xl text-gray-700 hover:bg-[#2563eb]/10 hover:text-[#1d4ed8] font-bold text-xs flex items-center gap-1 transition-colors"
          title="Orienter vers le Nord"
        >
          <Compass className="w-4 h-4 text-[#2563eb]" />
          <span>Nord</span>
        </button>

        <button
          onClick={handleTopDownView}
          className="p-2 rounded-xl text-gray-700 hover:bg-[#2563eb]/10 hover:text-[#1d4ed8] font-bold text-xs flex items-center gap-1 transition-colors"
          title="Vue du dessus (2D)"
        >
          <Eye className="w-4 h-4 text-[#2563eb]" />
          <span>Vue Haut</span>
        </button>
      </div>
    </div>
  );
}

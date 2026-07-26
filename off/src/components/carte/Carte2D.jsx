import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MAPBOX_TOKEN } from '../../constants/mapConfig';
import soundService from '../../services/soundService';

mapboxgl.accessToken = MAPBOX_TOKEN;

export default function Carte2D({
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
  const userMarkerRef = useRef(null);

  // Utiliser la ref passée ou interne pour le conteneur
  const containerToUse = mapContainerRef || internalContainerRef;

  // Initialisation de la carte Mapbox 2D
  useEffect(() => {
    if (!containerToUse.current) return;

    const map = new mapboxgl.Map({
      container: containerToUse.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [userPosition.longitude, userPosition.latitude],
      zoom: 12,
      pitch: 0,
      bearing: 0,
    });

    map.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  // Mettre à jour les marqueurs de la carte
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Supprimer les anciens marqueurs
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Marqueur de la position utilisateur
    if (userMarkerRef.current) userMarkerRef.current.remove();
    const userEl = document.createElement('div');
    userEl.className = 'w-6 h-6 rounded-full bg-[#1d4ed8] border-4 border-white shadow-xl relative animate-pulse';
    userEl.title = "Vous êtes ici";

    userMarkerRef.current = new mapboxgl.Marker({ element: userEl })
      .setLngLat([userPosition.longitude, userPosition.latitude])
      .addTo(map);

    // Marqueurs des centres de formation
    centres.forEach((centre) => {
      const el = document.createElement('div');
      const isSelected = selectedCentre?.id_centre === centre.id_centre;

      el.className = `w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg transition-transform duration-300 ${
        isSelected
          ? 'bg-[#1d4ed8] scale-125 border-2 border-white z-20'
          : 'bg-[#2563eb] hover:scale-110 border-2 border-white'
      }`;

      el.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
          <path d="M6 6h10"/>
          <path d="M6 10h10"/>
        </svg>
      `;

      el.addEventListener('click', () => {
        soundService.playClick();
        onSelectCentre(centre);
        map.flyTo({ center: [centre.longitude, centre.latitude], zoom: 14, duration: 1200 });
      });

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([centre.longitude, centre.latitude])
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [centres, selectedCentre, userPosition, onSelectCentre]);

  // Tracé d'itinéraire (GeoJSON LineString)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.on('load', () => {
      updateRouteLayer(map, itineraireCentre, userPosition);
    });

    if (map.isStyleLoaded()) {
      updateRouteLayer(map, itineraireCentre, userPosition);
    }
  }, [itineraireCentre, userPosition]);

  const updateRouteLayer = (map, centre, userPos) => {
    if (map.getSource('route')) {
      if (map.getLayer('route')) map.removeLayer('route');
      map.removeSource('route');
    }

    if (!centre) return;

    const routeGeoJSON = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: [
          [userPos.longitude, userPos.latitude],
          [centre.longitude, centre.latitude],
        ],
      },
    };

    map.addSource('route', {
      type: 'geojson',
      data: routeGeoJSON,
    });

    map.addLayer({
      id: 'route',
      type: 'line',
      source: 'route',
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
      },
      paint: {
        'line-color': '#2563eb',
        'line-width': 5,
        'line-dasharray': [2, 1],
      },
    });

    // Ajuster les limites de la vue
    const bounds = new mapboxgl.LngLatBounds();
    bounds.extend([userPos.longitude, userPos.latitude]);
    bounds.extend([centre.longitude, centre.latitude]);
    map.fitBounds(bounds, { padding: 80, maxZoom: 15 });
  };

  return <div ref={containerToUse} className="w-full h-full rounded-3xl overflow-hidden shadow-inner" />;
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Navigation, Filter, BookOpen, ChevronRight,
  Compass, Layers, Sparkles, Phone, ExternalLink
} from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';
import { getCentresProches, getAllCentres } from '../firebase/centreFormationService';
import { CATEGORIES_CENTRE, RAYONS_RECHERCHE_KM } from '../constants/mapConfig';
import Carte2D from '../components/carte/Carte2D';
import Carte3D from '../components/carte/Carte3D';
import Toggle2D3D from '../components/carte/Toggle2D3D';
import CarteControles from '../components/carte/CarteControles';
import CentreDetailPanel from '../components/carte/CentreDetailPanel';
import CarteLoader from '../components/carte/CarteLoader';
import soundService from '../services/soundService';

export default function CartePage() {
  const { position, loading: geoLoading, getCurrentUserLocation } = useGeolocation();

  const [is3D, setIs3D] = useState(false);
  const [rayonKm, setRayonKm] = useState(50);
  const [selectedCategorie, setSelectedCategorie] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const [centres, setCentres] = useState([]);
  const [filteredCentres, setFilteredCentres] = useState([]);
  const [selectedCentre, setSelectedCentre] = useState(null);
  const [itineraireCentre, setItineraireCentre] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  const mapContainerRef = useRef(null);

  // Charger les centres depuis Firestore
  useEffect(() => {
    async function loadData() {
      setLoadingData(true);
      const data = await getCentresProches(position.latitude, position.longitude, rayonKm);
      setCentres(data);
      setLoadingData(false);
    }
    loadData();
  }, [position, rayonKm]);

  // Filtrer les centres selon la recherche et la catégorie
  useEffect(() => {
    let result = [...centres];

    if (selectedCategorie !== 'Tous') {
      result = result.filter((c) => c.type?.toLowerCase() === selectedCategorie.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.nom.toLowerCase().includes(q) ||
          c.adresse.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q) ||
          c.formations?.some((f) => f.toLowerCase().includes(q))
      );
    }

    setFilteredCentres(result);
  }, [centres, selectedCategorie, searchQuery]);

  const handleSelectCentre = (centre) => {
    soundService.playClick();
    setSelectedCentre(centre);
  };

  const handleItineraire = (centre) => {
    soundService.playSuccess();
    setItineraireCentre(centre);
    setSelectedCentre(centre);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] py-6 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* HEADER DE PAGE & BARRE DE RECHERCHE */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-hero p-6 rounded-3xl shadow-warm-lg border border-[#2563eb]/20">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-[#2563eb]" />
              <span>Géolocalisation & Orientation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text)] tracking-tight mt-1">
              Centres de Formation à Proximité
            </h1>
          </div>

          {/* Toggle 2D / 3D */}
          <Toggle2D3D is3D={is3D} onToggle={(val) => setIs3D(val)} />
        </header>

        {/* BARRE DE FILTRES ET RECHERCHE */}
        <div className="glass-card p-4 rounded-3xl shadow-warm border border-[var(--color-border)] flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Input de Recherche */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par nom, ville ou formation (ex: Spring Boot, Symfony...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[var(--color-bg)] text-[var(--color-text)] rounded-2xl border border-[var(--color-border)] focus:outline-none focus:border-[#2563eb] transition-all"
            />
          </div>

          {/* Filtres par Catégorie */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
            {CATEGORIES_CENTRE.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundService.playClick();
                  setSelectedCategorie(cat);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategorie === cat
                    ? 'bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white shadow-warm'
                    : 'glass-panel text-[var(--color-text-muted)] hover:text-[#2563eb] hover:border-[#2563eb]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Bouton GPS */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={getCurrentUserLocation}
            className="w-full lg:w-auto px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-extrabold text-xs rounded-2xl shadow-warm flex items-center justify-center gap-2 hover:shadow-warm-lg transition-all shrink-0"
          >
            <Navigation className="w-4 h-4 text-white animate-spin-slow" />
            <span>Actualiser Position GPS</span>
          </motion.button>
        </div>

        {/* GRILLE 70% CARTE / 30% PANEL DE RÉSULTATS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[650px] relative">
          
          {/* CONTENEUR CARTE (70% = 8 cols) */}
          <div className="lg:col-span-8 h-full relative rounded-3xl overflow-hidden shadow-2xl border border-[#2563eb]/20">
            {loadingData || geoLoading ? (
              <CarteLoader />
            ) : is3D ? (
              <Carte3D
                userPosition={position}
                centres={filteredCentres}
                selectedCentre={selectedCentre}
                onSelectCentre={handleSelectCentre}
                itineraireCentre={itineraireCentre}
                mapContainerRef={mapContainerRef}
              />
            ) : (
              <Carte2D
                userPosition={position}
                centres={filteredCentres}
                selectedCentre={selectedCentre}
                onSelectCentre={handleSelectCentre}
                itineraireCentre={itineraireCentre}
                mapContainerRef={mapContainerRef}
              />
            )}

            {/* Contrôles Flottants de Carte */}
            <CarteControles
              onCenterOnUser={getCurrentUserLocation}
              rayonKm={rayonKm}
              onRayonChange={(r) => setRayonKm(r)}
              centresCount={filteredCentres.length}
              onResetItineraire={() => setItineraireCentre(null)}
              hasItineraire={!!itineraireCentre}
              mapContainerRef={mapContainerRef}
            />
          </div>

          {/* PANEL RÉSULTATS (30% = 4 cols) */}
          <div className="lg:col-span-4 h-full glass-card rounded-3xl p-4 shadow-xl border border-[var(--color-border)] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#2563eb]/15 pb-3 mb-3">
              <h3 className="font-bold text-[var(--color-text)] text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2563eb]" />
                Résultats ({filteredCentres.length})
              </h3>
              <span className="text-[11px] font-semibold text-[#2563eb]">Trié par distance</span>
            </div>

            {/* Liste scrollable des centres */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {filteredCentres.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--color-text-muted)]">
                  <Sparkles className="w-8 h-8 text-[#2563eb] mb-2 opacity-60" />
                  <p className="text-xs font-semibold text-[var(--color-text)]">Aucun centre dans ce rayon</p>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-1">
                    Essaie d'augmenter le rayon de recherche ou de modifier les filtres.
                  </p>
                </div>
              ) : (
                filteredCentres.map((c, idx) => (
                  <motion.div
                    key={c.id_centre || c.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => handleSelectCentre(c)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      selectedCentre?.id_centre === c.id_centre
                        ? 'bg-[#2563eb]/10 border-[#2563eb] shadow-warm'
                        : 'glass-panel hover:bg-[#2563eb]/5 border-[var(--color-border)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="px-2 py-0.5 bg-[#2563eb]/10 text-[#2563eb] font-bold text-[10px] uppercase rounded-md">
                          {c.type}
                        </span>
                        <h4 className="font-bold text-[var(--color-text)] text-sm mt-1 leading-snug">{c.nom}</h4>
                      </div>
                      <span className="text-xs font-bold text-[#2563eb] shrink-0 bg-[#2563eb]/10 px-2 py-1 rounded-lg border border-[#2563eb]/20">
                        {c.distanceKm} km
                      </span>
                    </div>

                    <p className="text-xs text-[var(--color-text-muted)] truncate mt-1.5">{c.adresse}</p>

                    {/* Badge Formations */}
                    {c.formations && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {c.formations.slice(0, 2).map((f, i) => (
                          <span key={i} className="text-[10px] bg-[#2563eb]/10 text-[#2563eb] px-2 py-0.5 rounded-md font-medium">
                            {f}
                          </span>
                        ))}
                        {c.formations.length > 2 && (
                          <span className="text-[10px] text-[var(--color-text-muted)] font-medium">+ {c.formations.length - 2}</span>
                        )}
                      </div>
                    )}

                    {/* Actions sur la carte */}
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#2563eb]/10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectCentre(c);
                        }}
                        className="text-xs font-semibold text-[var(--color-text-muted)] hover:text-[#2563eb] flex items-center gap-1"
                      >
                        Voir détails <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleItineraire(c);
                        }}
                        className="px-3 py-1.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:opacity-90 text-white font-bold text-xs rounded-xl transition-all shadow-warm"
                      >
                        Itinéraire
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* PANEL DÉTAIL EN MODAL LATÉRALE */}
      <CentreDetailPanel
        centre={selectedCentre}
        onClose={() => setSelectedCentre(null)}
        onItineraire={handleItineraire}
      />
    </div>
  );
}

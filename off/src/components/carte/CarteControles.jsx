import React from 'react';
import { motion } from 'framer-motion';
import { Navigation, Camera, RotateCcw, Filter, MapPin } from 'lucide-react';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';
import soundService from '../../services/soundService';

export default function CarteControles({
  onCenterOnUser,
  rayonKm,
  onRayonChange,
  centresCount,
  onResetItineraire,
  hasItineraire,
  mapContainerRef,
}) {
  const handleScreenshot = async () => {
    soundService.playNotification();
    if (!mapContainerRef?.current) return;
    try {
      toast.loading("Capture de la carte en cours...", { id: "snap" });
      const canvas = await html2canvas(mapContainerRef.current, {
        useCORS: true,
        allowTaint: true,
      });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = "mi-bosy-carte-formation.png";
      link.click();
      toast.success("Carte enregistrée avec succès !", { id: "snap" });
    } catch (e) {
      console.warn("Erreur capture d'écran :", e);
      toast.error("Impossible d'effectuer la capture.", { id: "snap" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-6 left-6 z-30 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-[#2563eb]/30 max-w-xs w-full space-y-3"
    >
      {/* Header avec compteur */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-[#2563eb]" />
          Rayon : <span className="text-[#1d4ed8]">{rayonKm} km</span>
        </span>
        <span className="px-2.5 py-0.5 bg-[#2563eb]/15 text-[#1d4ed8] text-[11px] font-extrabold rounded-full">
          {centresCount} trouvés
        </span>
      </div>

      {/* Slider de rayon */}
      <input
        type="range"
        min="5"
        max="100"
        step="5"
        value={rayonKm}
        onChange={(e) => onRayonChange(Number(e.target.value))}
        className="w-full accent-[#2563eb] cursor-pointer"
      />

      {/* Boutons d'action */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        {/* Recentrer sur ma position */}
        <button
          onClick={() => {
            soundService.playClick();
            onCenterOnUser();
          }}
          className="py-2 px-3 bg-gray-100 hover:bg-[#2563eb]/10 text-gray-800 hover:text-[#1d4ed8] font-bold text-[11px] rounded-xl transition-all flex items-center justify-center gap-1.5"
          title="Centrer la carte sur ma position GPS"
        >
          <Navigation className="w-3.5 h-3.5 text-[#2563eb]" />
          Ma position
        </button>

        {/* Capture d'écran */}
        <button
          onClick={handleScreenshot}
          className="py-2 px-3 bg-gray-100 hover:bg-[#2563eb]/10 text-gray-800 hover:text-[#1d4ed8] font-bold text-[11px] rounded-xl transition-all flex items-center justify-center gap-1.5"
          title="Prendre une capture de la carte"
        >
          <Camera className="w-3.5 h-3.5 text-[#2563eb]" />
          Capture
        </button>
      </div>

      {/* Réinitialiser l'itinéraire si présent */}
      {hasItineraire && (
        <button
          onClick={() => {
            soundService.playClick();
            onResetItineraire();
          }}
          className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-red-200"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Effacer l'itinéraire
        </button>
      )}
    </motion.div>
  );
}

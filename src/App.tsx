import { useState, useEffect } from 'react';
import { MapView } from './components/MapView';
import { TripInfo } from './components/TripInfo';
import { StopsList } from './components/StopsList';
import { Bus, ChevronDown, QrCode, Share2, Wifi } from 'lucide-react';  
import { motion, AnimatePresence } from 'motion/react';

// Simulated route data
const ROUTE_POINTS = [
  { lat: -12.046374, lng: -77.042793 }, // Lima
  { lat: -12.156374, lng: -77.092793 },
  { lat: -12.266374, lng: -77.142793 },
  { lat: -12.376374, lng: -77.192793 },
  { lat: -12.486374, lng: -77.242793 },
  { lat: -12.596374, lng: -77.292793 }, // Ica
];

const STOPS_DATA = [
  { id: '1', name: 'Terminal Lima', time: '08:00 AM', status: 'completed' as const, lat: -12.046374, lng: -77.042793 },
  { id: '2', name: 'Peaje Pucusana', time: '09:15 AM', status: 'completed' as const, lat: -12.156374, lng: -77.092793 },
  { id: '3', name: 'Paradero Cañete', time: '10:30 AM', status: 'current' as const, lat: -12.266374, lng: -77.142793 },
  { id: '4', name: 'Chincha', time: '11:45 AM', status: 'upcoming' as const, lat: -12.376374, lng: -77.192793 },
  { id: '5', name: 'Pisco', time: '01:00 PM', status: 'upcoming' as const, lat: -12.486374, lng: -77.242793 },
  { id: '6', name: 'Terminal Ica', time: '02:30 PM', status: 'upcoming' as const, lat: -12.596374, lng: -77.292793 },
];

export default function App() {
  const [currentPosition, setCurrentPosition] = useState({ lat: -12.266374, lng: -77.142793 });
  const [currentSpeed, setCurrentSpeed] = useState(85);
  const [showDetails, setShowDetails] = useState(false);
  const [progress, setProgress] = useState(42);

  // Simulate real-time GPS updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPosition(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
      setCurrentSpeed(prev => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 10)));
      setProgress(prev => Math.min(100, prev + 0.1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile frame */}
      <div className="w-full max-w-md h-[calc(100vh-2rem)] bg-background border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Bus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-white">BusTracker</h2>
                <div className="flex items-center gap-1 text-white/80 text-sm">
                  <Wifi className="w-3 h-3" />
                  <span>GPS Conectado</span>
                </div>
              </div>
            </div>
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <p className="text-white/70 text-xs">Llegada est.</p>
              <p className="text-white">2:30 PM</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <p className="text-white/70 text-xs">Distancia</p>
              <p className="text-white">125 km</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <p className="text-white/70 text-xs">Velocidad</p>
              <p className="text-white">{Math.round(currentSpeed)} km/h</p>
            </div>
          </div>
        </div>

        {/* Map section */}
        <div className="flex-shrink-0 h-64 p-4">
          <MapView
            currentLat={currentPosition.lat}
            currentLng={currentPosition.lng}
            route={ROUTE_POINTS}
            stops={STOPS_DATA}
          />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <div className="space-y-4">
            {/* Trip info */}
            <TripInfo
              origin="Terminal Lima"
              destination="Terminal Ica"
              estimatedArrival="2:30 PM"
              distanceRemaining="125 km"
              currentSpeed={Math.round(currentSpeed)}
              vehicleNumber="Bus 247-A"
              progress={progress}
            />

            {/* Stops list */}
            <StopsList stops={STOPS_DATA} />

            {/* Additional info section */}
            <div className="bg-muted/50 rounded-xl p-4">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="flex items-center justify-between w-full"
              >
                <h4>Información adicional</h4>
                <motion.div
                  animate={{ rotate: showDetails ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>

              <AnimatePresence>
                {showDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Conductor:</span>
                        <span>Juan Pérez</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Placa:</span>
                        <span>ABC-123</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Empresa:</span>
                        <span>Transportes Rápidos SAC</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Servicio:</span>
                        <span>Ejecutivo</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Asientos:</span>
                        <span>32 / 40 ocupados</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* QR Scan prompt */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <QrCode className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-white">¿Nuevo pasajero?</h4>
                <p className="text-white/80 text-sm">Escanea el QR del asiento para ver esta información</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Clock, MapPin, Navigation2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface TripInfoProps {
  origin: string;
  destination: string;
  estimatedArrival: string;
  distanceRemaining: string;
  currentSpeed: number;
  vehicleNumber: string;
  progress: number;
}

export function TripInfo({
  origin,
  destination,
  estimatedArrival,
  distanceRemaining,
  currentSpeed,
  vehicleNumber,
  progress
}: TripInfoProps) {
  return (
    <div className="space-y-4">
      {/* Vehicle info */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground">Vehículo</p>
          <h3>{vehicleNumber}</h3>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span>En ruta</span>
        </div>
      </div>

      {/* Route */}
      <div className="bg-muted/50 rounded-xl p-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1">
            <p className="text-muted-foreground">Origen</p>
            <p>{origin}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-1.5">
          <div className="w-px h-8 bg-border" />
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1">
            <div className="w-3 h-3 rounded-full bg-red-500" />
          </div>
          <div className="flex-1">
            <p className="text-muted-foreground">Destino</p>
            <p>{destination}</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between mb-2">
          <span className="text-muted-foreground">Progreso del viaje</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-xl p-3">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Clock className="w-4 h-4" />
            <p className="text-sm">Llegada</p>
          </div>
          <p>{estimatedArrival}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-3">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <MapPin className="w-4 h-4" />
            <p className="text-sm">Distancia</p>
          </div>
          <p>{distanceRemaining}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-3">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <TrendingUp className="w-4 h-4" />
            <p className="text-sm">Velocidad</p>
          </div>
          <p>{currentSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
}

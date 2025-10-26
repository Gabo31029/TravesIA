import { Check, Circle, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface Stop {
  id: string;
  name: string;
  time: string;
  status: 'completed' | 'current' | 'upcoming';
  lat: number;
  lng: number;
}

interface StopsListProps {
  stops: Stop[];
}

export function StopsList({ stops }: StopsListProps) {
  return (
    <div>
      <h3 className="mb-4">Paradas en ruta</h3>
      <div className="space-y-1">
        {stops.map((stop, index) => (
          <motion.div
            key={stop.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative flex items-center gap-3 p-3 rounded-lg transition-colors ${
              stop.status === 'current'
                ? 'bg-blue-50 border border-blue-200'
                : stop.status === 'completed'
                ? 'bg-muted/30'
                : 'bg-card border border-border'
            }`}
          >
            {/* Status indicator */}
            <div className="relative flex-shrink-0">
              {stop.status === 'completed' ? (
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              ) : stop.status === 'current' ? (
                <div className="relative">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-75" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-border bg-background flex items-center justify-center">
                  <Circle className="w-3 h-3 text-muted-foreground" />
                </div>
              )}

              {/* Connecting line */}
              {index < stops.length - 1 && (
                <div
                  className={`absolute left-3 top-6 w-px h-10 -mb-10 ${
                    stop.status === 'completed'
                      ? 'bg-green-500'
                      : 'bg-border'
                  }`}
                />
              )}
            </div>

            {/* Stop info */}
            <div className="flex-1 min-w-0">
              <p className={
                stop.status === 'completed'
                  ? 'text-muted-foreground'
                  : stop.status === 'current'
                  ? ''
                  : ''
              }>
                {stop.name}
              </p>
              <p className="text-sm text-muted-foreground">{stop.time}</p>
            </div>

            {/* Status badge */}
            {stop.status === 'current' && (
              <div className="px-2 py-1 bg-blue-600 text-white rounded text-sm">
                Ahora
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

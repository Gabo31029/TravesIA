import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface MapViewProps {
  currentLat: number;
  currentLng: number;
  route: { lat: number; lng: number }[];
  stops: { lat: number; lng: number; name: string }[];
}

export function MapView({ currentLat, currentLng, route, stops }: MapViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Calculate bounds
    const allLats = [...route.map(p => p.lat), ...stops.map(s => s.lat), currentLat];
    const allLngs = [...route.map(p => p.lng), ...stops.map(s => s.lng), currentLng];
    const minLat = Math.min(...allLats);
    const maxLat = Math.max(...allLats);
    const minLng = Math.min(...allLngs);
    const maxLng = Math.max(...allLngs);

    const padding = 40;
    const latRange = maxLat - minLat || 0.01;
    const lngRange = maxLng - minLng || 0.01;

    const toX = (lng: number) => ((lng - minLng) / lngRange) * (width - 2 * padding) + padding;
    const toY = (lat: number) => height - (((lat - minLat) / latRange) * (height - 2 * padding) + padding);

    // Draw route
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    
    ctx.beginPath();
    route.forEach((point, i) => {
      const x = toX(point.lng);
      const y = toY(point.lat);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw stops
    stops.forEach((stop, index) => {
      const x = toX(stop.lng);
      const y = toY(stop.lat);
      
      // Stop circle
      ctx.fillStyle = index === 0 ? '#10b981' : index === stops.length - 1 ? '#ef4444' : '#ffffff';
      ctx.strokeStyle = index === 0 ? '#059669' : index === stops.length - 1 ? '#dc2626' : '#3b82f6';
      ctx.lineWidth = 2;
      
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Draw current position
    const currentX = toX(currentLng);
    const currentY = toY(currentLat);

    // Pulsing circle
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.beginPath();
    ctx.arc(currentX, currentY, 20, 0, Math.PI * 2);
    ctx.fill();

    // Main circle
    ctx.fillStyle = '#3b82f6';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(currentX, currentY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Direction indicator
    ctx.save();
    ctx.translate(currentX, currentY);
    ctx.rotate((heading * Math.PI) / 180);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(3, 2);
    ctx.lineTo(0, 0);
    ctx.lineTo(-3, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

  }, [currentLat, currentLng, route, stops, heading]);

  useEffect(() => {
    // Simulate heading changes
    const interval = setInterval(() => {
      setHeading(prev => (prev + 2) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
      
      {/* Zoom controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <span className="text-xl">+</span>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <span className="text-xl">−</span>
        </button>
      </div>

      {/* Center on location button */}
      <button className="absolute bottom-4 right-4 w-12 h-12 bg-blue-600 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
        <Navigation className="w-5 h-5 text-white" />
      </button>
    </div>
  );
}

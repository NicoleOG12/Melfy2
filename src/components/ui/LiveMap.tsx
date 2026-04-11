import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

export interface RouteControlProps {
    origin: [number, number];
    destination: [number, number];
    currentPosition?: [number, number];
}

// Ícones Customizados
const createIcon = (colorClass: string, iconHtml: string) => {
    return L.divIcon({
        html: `
            <div class="relative w-10 h-10 flex items-center justify-center">
                <div class="absolute inset-0 ${colorClass} rounded-full shadow-lg border-2 border-white flex items-center justify-center animate-in zoom-in">
                    ${iconHtml}
                </div>
                <div class="absolute -bottom-1.5 w-3 h-3 ${colorClass.split(' ')[0]} rotate-45 border-r-2 border-b-2 border-white"></div>
            </div>
        `,
        className: 'bg-transparent border-0',
        iconSize: [40, 48],
        iconAnchor: [20, 48],
        popupAnchor: [0, -48],
    });
};

const StoreIcon = createIcon(
    'bg-mellow-yellow-400 text-cosy-brown-800',
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>'
);

const UserIcon = createIcon(
    'bg-green-500 text-white',
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
);

const DriverIcon = createIcon(
    'bg-blue-500 text-white animate-bounce',
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h3.5a1 1 0 0 0 1-1h.5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-2.5a2 2 0 0 0-2 2v7Z"/><path d="M14 8h8"/><path d="M11 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M21 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>'
);

// Ajusta o zoom do mapa para mostrar todos os pontos
const MapFitter: React.FC<{ points: [number, number][] }> = ({ points }) => {
    const map = useMap();
    useEffect(() => {
        if (points.length > 0) {
            const bounds = L.latLngBounds(points);
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [map, points]);
    return null;
};

// Componente principal do Mapa em Tempo Real
const LiveMap: React.FC<RouteControlProps> = ({ origin, destination, currentPosition }) => {
    const allPoints = [origin, destination];
    if (currentPosition) allPoints.push(currentPosition);

    return (
        <div className="w-full h-full min-h-[300px] rounded-[2rem] overflow-hidden border-4 border-cosy-brown-100/30 shadow-inner relative z-10 bg-[#e5e3df]">
            <MapContainer
                center={origin}
                zoom={14}
                scrollWheelZoom={false}
                className="w-full h-full z-0 font-sans"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />

                <Marker position={origin} icon={StoreIcon}>
                    <Popup className="font-sans font-bold text-cosy-brown-800">Loja (Coleta)</Popup>
                </Marker>

                <Marker position={destination} icon={UserIcon}>
                    <Popup className="font-sans font-bold text-cosy-brown-800">Cliente (Entrega)</Popup>
                </Marker>

                {currentPosition && (
                    <Marker position={currentPosition} icon={DriverIcon}>
                        <Popup className="font-sans font-bold text-blue-600">Entregador</Popup>
                    </Marker>
                )}

                <MapFitter points={allPoints} />
            </MapContainer>
        </div>
    );
};

export default LiveMap;

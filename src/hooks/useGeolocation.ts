import { useState } from 'react';

interface GeolocationState {
    coordinates: { lat: number; lng: number } | null;
    error: string | null;
    loading: boolean;
}

export const useGeolocation = () => {
    const [state, setState] = useState<GeolocationState>({
        coordinates: null,
        error: null,
        loading: false,
    });

    const getLocation = () => {
        if (!navigator.geolocation) {
            setState(s => ({ ...s, error: 'Geolocalização não suportada pelo navegador.', loading: false }));
            return;
        }

        setState(s => ({ ...s, loading: true, error: null }));

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setState({
                    coordinates: {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    },
                    loading: false,
                    error: null,
                });
            },
            (error) => {
                setState({
                    coordinates: null,
                    error: error.message,
                    loading: false,
                });
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    };

    return { ...state, getLocation };
};

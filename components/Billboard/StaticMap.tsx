'use client';

import React, { useEffect, useState } from 'react';
import {
    GoogleMap,
    Libraries,
    Marker,
} from '@react-google-maps/api';
import { useMediaQuery } from 'react-responsive'
import { useGoogleMaps } from '@/hooks/useGoogleMaps';

interface Location {
    latitude: number;
    longitude: number;
}

interface StaticPointProps {
    location: Location;
}

const containerStyle = {
    width: '100%',
    height: '350px',
};

// Move libraries array outside component to avoid LoadScript warning
const GOOGLE_MAPS_LIBRARIES: Libraries = ['places'];

export default function StaticMap({ location }: StaticPointProps) {
    const isMax768 = useMediaQuery({ maxWidth: 768 })
    const { isLoaded } = useGoogleMaps();

    const [markerPosition, setMarkerPosition] = useState({
        lat: location.latitude,
        lng: location.longitude,
    });

    if (!isLoaded) return <p>Loading map...</p>;

    return (
        <div>
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={markerPosition}
                zoom={14}
                options={{
                    gestureHandling: isMax768 ? 'greedy' : 'auto',
                    zoomControl: true
                }}
            >
                <Marker
                    position={markerPosition}
                />
            </GoogleMap>
        </div>
    );
}

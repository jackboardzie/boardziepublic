// hooks/useUserLocationBounds.ts
"use client";
import { useEffect, useState } from "react";
import { useGoogleMaps } from "./useGoogleMaps";

type Location = {
  lat: number;
  lng: number;
};

type Bounds = {
  neLat: number;
  neLng: number;
  swLat: number;
  swLng: number;
};

export function useUserLocationBounds(radiusInMeters = 5000) {
  const [location, setLocation] = useState<Location | null>(null);
  const [bounds, setBounds] = useState<Bounds | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { isLoaded } = useGoogleMaps()

  useEffect(() => {
    if (!isLoaded) return;
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setLocation({ lat, lng });

        const center = new google.maps.LatLng(lat, lng); // No need to reload the API
        const circle = new google.maps.Circle({
          center,
          radius: radiusInMeters,
        });

        const bounds = circle.getBounds();
        if (bounds) {
          const ne = bounds.getNorthEast();
          const sw = bounds.getSouthWest();
          setBounds({
            neLat: ne.lat(),
            neLng: ne.lng(),
            swLat: sw.lat(),
            swLng: sw.lng(),
          });
        }
      },
      (err) => setError(err.message)
    );
  }, [radiusInMeters, isLoaded]);

  return { location, bounds, error };
}

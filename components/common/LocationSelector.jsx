import React, { useEffect } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useRef } from "react";
import { useRouter } from "next/router";
// Move libraries array outside component to avoid LoadScript warning
const GOOGLE_MAPS_LIBRARIES = ['places'];

export default function LocationSelector({ className }) {
  const searchInputRef = useRef(null);
  const router = useRouter();
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
  });
  useEffect(() => {
    if (
      !isLoaded ||
      !searchInputRef.current ||
      !window.google ||
      !window.google.maps ||
      !window.google.maps.places
      //   ||   !mapRef.current
    )
      return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      searchInputRef.current,
      {
        types: ["geocode"], // Restrict to addresses
        componentRestrictions: { country: "us" }, // Adjust if needed
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry || !place.geometry.location) {
        console.error("No location data found");
        return;
      }
      router.push(
        "/search?location=" +
        place.geometry.location.lat() +
        "," +
        place.geometry.location.lng() +
        "&zoom=" +
        "12"
      );
      // Move map to selected location
      //   mapRef.current.setCenter(place.geometry.location);
      //   mapRef.current.setZoom(12);
    });

    return () => google.maps.event.clearInstanceListeners(autocomplete);
  }, [isLoaded]);

  return (
    <input
      ref={searchInputRef}
      type="text"
      placeholder="Search Billboard locations..."
      className={`!border-2 !border-gray-400 text-sm !w-full bg-white rounded-lg max-w-[900px] ${className}`}
      style={{
        width: "300px",
        padding: "5px 8px",
        margin: "6px",
        border: "2px solid gray",
      }}
    />
  );
}

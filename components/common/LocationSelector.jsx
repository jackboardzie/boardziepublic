import React, { useEffect } from "react";
import { useRef } from "react";
import { useRouter } from "next/router";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import toast from "react-hot-toast";

export default function LocationSelector({ className, setSelectedPlace }) {
  const searchInputRef = useRef(null);
  const router = useRouter();
  const { isLoaded } = useGoogleMaps();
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

      const location = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };

      setSelectedPlace(location);
      // router.push(
      //   "/search?location=" +
      //   place.geometry.location.lat() +
      //   "," +
      //   place.geometry.location.lng() +
      //   "&zoom=" +
      //   "12"
      // );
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
      placeholder="Find billboards near me..."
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

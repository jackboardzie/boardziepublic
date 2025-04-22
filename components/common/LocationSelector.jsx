import React, { useEffect } from "react";
import { useRef } from "react";
import { useRouter } from "next/router";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import toast from "react-hot-toast";

export default function LocationSelector({ className, onPlaceSelect, isSearchPage, setRemoveBoundaries }) {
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
        fields: ["geometry", "place_id"]
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry || !place.geometry.location) {
        console.error("No location data found");
        return;
      }

      if (isSearchPage) {
        const { place_id } = place;
        let lat = place.geometry.location.lat()
        let lng = place.geometry.location.lng()
        setRemoveBoundaries && setRemoveBoundaries(false)
        router.push(
          `/search?location=${lat},${lng}&zoom=5&placeId=${place_id}`
        );
        if (searchInputRef.current) {
          searchInputRef.current.value = "";
        }
      }
      else {
        onPlaceSelect(place);
      }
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

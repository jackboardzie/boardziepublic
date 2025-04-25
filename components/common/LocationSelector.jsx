import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { useRouter } from "next/router";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

export default function LocationSelector({ className, onPlaceSelect, isSearchPage, setRemoveBoundaries }) {
  const searchInputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const router = useRouter();
  const { isLoaded } = useGoogleMaps();
  const [prediction, setPrediction] = useState("");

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

    const input = searchInputRef.current;

    const autocomplete = new window.google.maps.places.Autocomplete(
      input,
      {
        types: ["geocode"], // Restrict to addresses
        componentRestrictions: { country: "us" }, // Adjust if needed
        fields: ["geometry", "place_id"]
      }
    );
    autocompleteRef.current = autocomplete;

    autocomplete.addListener("place_changed", () => {
      setPrediction("");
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
        if (input) {
          // input.value = "";
          setPrediction("");
        }
      }
      else {
        setPrediction("");
        onPlaceSelect(place);
      }
    });

    // Handle Enter key manually to force-select first suggestion
    const handleKeyDown = async (e) => {
      if (e.key == "ArrowUp" || e.key == "ArrowDown") {
        setPrediction("")
      }
      if (e.key === "Enter" && autocompleteRef.current) {
        e.preventDefault(); // Prevent form submit
        selectPredictionByInput(input)

      }
    };

    input.addEventListener("keydown", handleKeyDown);

    return () => {
      google.maps.event.clearInstanceListeners(autocomplete);
      input.removeEventListener("keydown", handleKeyDown);
    }
  }, [isLoaded]);

  const handleInput = (e) => {
    const value = e.target.value;
    if (!value.trim()) {
      setPrediction("");
      return;
    }

    const service = new window.google.maps.places.AutocompleteService();
    service.getPlacePredictions(
      {
        input: value,
        componentRestrictions: { country: "us" },
      },
      (predictions, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          predictions.length > 0
        ) {
          const fullPrediction = predictions[0].description;
          const lowerInput = value.toLowerCase();
          const lowerPrediction = fullPrediction.toLowerCase();

          if (lowerPrediction.startsWith(lowerInput)) {
            // Extract only the remaining part after the user input
            const suggestionPart = fullPrediction.slice(value.length);
            setPrediction(value + suggestionPart); // So casing is userInput + correct prediction
          } else {
            setPrediction("");
          }
        } else {
          setPrediction("");
        }
      }
    );
  };

  useEffect(() => {
    const input = searchInputRef.current;
    if (!input) return;

    const clearPrediction = () => {
      setPrediction(""); // Clear prediction *before* click is completed
    };

    const handleChange = () => {
      if (!input.value.trim()) {
        setPrediction("");
      }
    };

    input.addEventListener("input", handleChange);
    input.addEventListener("mousedown", clearPrediction); // for desktop
    input.addEventListener("touchstart", clearPrediction); // for mobile

    return () => {
      input.removeEventListener("input", handleChange);
      input.removeEventListener("mousedown", clearPrediction);
      input.removeEventListener("touchstart", clearPrediction);
    };
  }, []);

  const selectPredictionByInput = (inputValue) => {
    let input = inputValue // searchInput.current
    const service = new window.google.maps.places.AutocompleteService();
    service.getPlacePredictions(
      {
        input: input.value,
        componentRestrictions: { country: "us" },
      },
      (predictions, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          predictions.length > 0
        ) {
          const topPrediction = predictions[0];
          // input.value = topPrediction.description;

          const placesService = new window.google.maps.places.PlacesService(document.createElement("div"));
          placesService.getDetails(
            {
              placeId: topPrediction.place_id,
              fields: ["geometry", "place_id"],
            },
            (place, status) => {
              if (
                status === window.google.maps.places.PlacesServiceStatus.OK &&
                place?.geometry?.location
              ) {
                const lat = place.geometry.location.lat();
                const lng = place.geometry.location.lng();
                setRemoveBoundaries?.(false);
                router.push(`/search?location=${lat},${lng}&zoom=5&placeId=${place.place_id}`);
                // input.value = "";
                setPrediction("");
                onPlaceSelect?.(place);
              }
            }
          );
        }
      }
    );
  };


  return (
    <div className={cn(`h-[40px] relative w-full max-w-[900px] border-2 border-solid !border-gray-400 m-[6px] rounded-lg `, className)}>
      <input
        ref={searchInputRef}
        onInput={handleInput}
        type="text"
        placeholder="Find billboards near me..."
        className={`absolute top-0 left-0 bg-transparent z-[2] text-sm !w-full h-full px-[6px]`}
      />
      <input
        disabled
        value={prediction}
        className="absolute top-0 left-0 bg-transparent z-[1] text-sm !w-full h-full px-[6px] text-gray-400 pointer-events-none"
      />
    </div>
  );
}

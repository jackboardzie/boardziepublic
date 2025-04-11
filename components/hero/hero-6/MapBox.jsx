import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useSearchParams } from "next/navigation";
import useBillboards from "../../../hooks/useBillboards";
import SingleBox from "./SingleBox";
import StreetViewDialogue from "./StreetViewDialogue";
import LocationSelector from "../../common/LocationSelector";
import { useMediaQuery } from 'react-responsive'
const mapContainerStyle = {
  width: "100%",
  height: "100vh",
};

const defaultCenter = {
  lat: 33.4484, // Default center (Phoenix, Arizona)
  lng: -112.074,
};

const defaultNeLat = 33.748;
const defaultNeLng = -111.836;
const defaultSwLat = 33.148;
const defaultSwLng = -112.574;
// Move libraries array outside component to avoid LoadScript warning
const GOOGLE_MAPS_LIBRARIES = ['places'];

const BillboardMap = () => {
  const {
    billboards: billboardData,
    isLoading,
    getBillboardById,
    updateBounds, // ✅ Updated hook function
  } = useBillboards();
  const searchInputRef = useRef(null);
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
  });
  const searchParams = useSearchParams();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedBillboard, setSelectedBillboard] = useState(null);
  const [selectedMode, setSelectedMode] = useState("map");
  const mapRef = useRef(null);
  const isMax768 = useMediaQuery({ maxWidth: 768 })

  const handleMarkerClick = (billboard) => {
    setSelectedBillboard(billboard);
  };

  const handleSidebarClick = useCallback((billboard) => {
    setSelectedBillboard(billboard);
    if (mapRef.current) {
      mapRef.current.panTo({
        lat: billboard.location.coordinates[1],
        lng: billboard.location.coordinates[0],
      });
    }
  }, []);

  // ✅ Fetch billboards when the map stops moving
  const handleMapIdle = useCallback(() => {
    if (mapRef.current) {
      const bounds = mapRef.current.getBounds();
      if (!bounds) return;

      const ne = bounds.getNorthEast();
      const sw = bounds.getSouthWest();
      console.log(ne.lat(), ne.lng(), sw.lat(), sw.lng());
      updateBounds(ne.lat(), ne.lng(), sw.lat(), sw.lng()); // ✅ Use new bounds
    }
  }, [updateBounds]);

  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
    const bounds = new google.maps.LatLngBounds(
      { lat: defaultSwLat, lng: defaultSwLng }, // SW corner
      { lat: defaultNeLat, lng: defaultNeLng } // NE corner
    );
    map.fitBounds(bounds); // ✅ Fit the map to bounds
  }, []);

  const handleInfoWindowClick = () => {
    if (!selectedBillboard) return;
    setIsDialogOpen(true);
  };

  // const handleMapLoad = useCallback((map) => {
  //   mapRef.current = map;

  //   // Use Google Geolocation API instead of navigator.geolocation
  //   fetch(
  //     `https://www.googleapis.com/geolocation/v1/geolocate?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //     {
  //       method: "POST",
  //     }
  //   )
  //     .then((response) => response.json())
  //     .then((data) => {
  //       if (data.location) {
  //         const userLat = data.location.lat;
  //         const userLng = data.location.lng;

  //         const bounds = new google.maps.LatLngBounds(
  //           { lat: userLat - 0.05, lng: userLng - 0.05 }, // SW
  //           { lat: userLat + 0.05, lng: userLng + 0.05 } // NE
  //         );

  //         map.fitBounds(bounds);
  //       } else {
  //         console.error("Failed to get location from Geolocation API.");
  //       }
  //     })
  //     .catch((error) => {
  //       console.error("Error calling Geolocation API:", error);
  //     });
  // }, []);

  const fetchBillboardById = async (id) => {
    try {
      let billboard = await getBillboardById(id);
      billboard = billboard.data;
      console.log("The Billboard is ", billboard);
      if (billboard) {
        setSelectedBillboard(billboard);
        setIsDialogOpen(true);
        mapRef.current.panTo({
          lat: billboard.location.coordinates[1],
          lng: billboard.location.coordinates[0],
        });
      }
    } catch (err) {
      // console.error(err);
    }
  };

  useEffect(() => {
    if (!mapRef.current) return;
    const billboardId = searchParams.get("billboardId");
    if (billboardId) {
      fetchBillboardById(billboardId);
      return;
    }
    const map = mapRef.current;
    const locationParam = searchParams.get("location");
    const zoomParam = searchParams.get("zoom");

    if (locationParam && zoomParam) {
      const [lat, lng] = locationParam.split(",").map(Number);
      const zoom = parseInt(zoomParam);

      if (!isNaN(lat) && !isNaN(lng) && !isNaN(zoom)) {
        map.setCenter({ lat, lng });
        map.setZoom(zoom);
        return;
      }
    }
    if (
      !isLoaded ||
      !searchInputRef.current ||
      !window.google ||
      !window.google.maps ||
      !window.google.maps.places ||
      !mapRef.current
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

      // Move map to selected location
      mapRef.current.setCenter(place.geometry.location);
      mapRef.current.setZoom(12);
    });

    return () => google.maps.event.clearInstanceListeners(autocomplete);
  }, [isLoaded, mapRef.current, searchParams]);

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <>
      <div className="w-full flex bg-gray-200 justify-center px-6 items-center">
        <LocationSelector
          className={
            "!border-2 !border-gray-400 text-sm !w-full bg-white rounded-lg max-w-[900px]"
          }
        />
        {/* <input
          ref={searchInputRef}
          type="text"
          placeholder="Search Billboard locations..."
          className="!border-2 !border-gray-400 text-sm !w-full bg-white rounded-lg max-w-[900px]"
          style={{
            width: "300px",
            padding: "5px 8px",
            margin: "6px",
            border: "2px solid gray",
          }}
        /> */}
      </div>
      <div className="flex h-[85vh]">
        <div
          className={`${selectedMode == "list" ? "block " : "hidden"
            } md:block !w-full md:!w-1/3 bg-gray-100 overflow-y-auto`}
        >
          <div className="bg-white px-[1rem] mb-2">
            <h2 className="text-md font-bold text-blue-800 mb-4">
              Billboards & OOH Advertising Locations
            </h2>
            <p className="text-sm">{billboardData.length} Locations</p>
          </div>
          <div className="px-[1rem]">
            {selectedBillboard?._id && (
              <SingleBox
                key={selectedBillboard._id}
                billboard={selectedBillboard}
                isSelected={true}
              />
            )}
            {billboardData.map((billboard, ind) => (
              <SingleBox
                key={billboard._id}
                billboard={billboard}
                handleSidebarClick={handleSidebarClick}
                index={ind}
                isSelected={false}
              />
            ))}
          </div>
        </div>

        <div className={`${selectedMode == "map" ? "flex " : "hidden"} w-full`}>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            defaultCenter={defaultCenter}
            zoom={12}
            options={{
              gestureHandling: isMax768 ? 'greedy' : 'auto',
              zoomControl: true
            }}
            onLoad={handleMapLoad}
            onIdle={handleMapIdle} // ✅ Fetch data when map stops moving
          >
            {billboardData.map((billboard) => (
              <Marker
                key={billboard._id}
                position={{
                  lat: billboard.location.coordinates[1],
                  lng: billboard.location.coordinates[0],
                }}
                onClick={() => handleMarkerClick(billboard)}
                icon={{
                  url:
                    selectedBillboard?._id === billboard._id
                      ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                      : "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                }}
              />
            ))}

            {selectedBillboard && (
              <InfoWindow
                position={{
                  lat: selectedBillboard.location.coordinates[1],
                  lng: selectedBillboard.location.coordinates[0],
                }}
                onCloseClick={() => setSelectedBillboard(null)}
              >
                <div
                  onClick={handleInfoWindowClick}
                  className="flex gap-2 cursor-pointer"
                >
                  <img
                    src={`https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${selectedBillboard.location.coordinates[1]},${selectedBillboard.location.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
                    alt="Billboard Location"
                    className="rounded-lg w-[8rem] mt-2"
                  />
                  <div>
                    <h3 className="text-[16px] font-bold">
                      {selectedBillboard.title}
                    </h3>
                    <p className="text-xs">{selectedBillboard.description}</p>
                    <div className="w-full">
                      <ul>
                        <li className="font-semibold text-xs text-gray-600">
                          State :{" "}
                          <span className="font-normal">
                            {selectedBillboard.location.state}
                          </span>
                        </li>
                        <li className="font-semibold text-xs text-gray-600">
                          City :{" "}
                          <span className="font-normal">
                            {selectedBillboard.location.city}
                          </span>
                        </li>
                        <li className="font-semibold text-xs text-gray-600">
                          Type :{" "}
                          <span className="font-normal">
                            {selectedBillboard.mediaType[0] || "N/A"}
                          </span>
                        </li>
                        <li className="font-semibold text-xs text-gray-600">
                          Roadway :{" "}
                          <span className="font-normal">
                            {"jack@boardzie.com"}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </div>
      </div>
      <div className="mt-28 mb:mt-[0rem]">
        <div className=" md:hidden fixed w-full bottom-0 flex p-2 bg-blue-700 text-white">
          <button
            onClick={() => {
              setSelectedMode("map");
            }}
            className={`${selectedMode == "map" ? "bg-blue-900" : "bg-blue-700"
              } px-4 w-1/2 hover:bg-blue-900 rounded-lg !font-cooper `}
          >
            Map
          </button>
          <button
            onClick={() => {
              setSelectedMode("list");
            }}
            className={`${selectedMode == "list" ? "bg-blue-900 " : "bg-blue-700"
              } px-4 w-1/2 hover:bg-blue-900 rounded-lg !font-cooper`}
          >
            List
          </button>
        </div>
      </div>
      <StreetViewDialogue
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        selectedBillboard={selectedBillboard}
      />
    </>
  );
};

export default BillboardMap;
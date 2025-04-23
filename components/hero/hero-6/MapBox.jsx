"use client"
import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow
} from "@react-google-maps/api";
import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from "next/navigation";
import useNearbyBillboards from "@/hooks/useNearbyBillboards";
import SingleBox from "./SingleBox";
import StreetViewDialogue from "./StreetViewDialogue";
import LocationSelector from "../../common/LocationSelector";
import { useMediaQuery } from 'react-responsive'
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import Image from "next/image";
import { LuLoaderCircle } from "react-icons/lu";
import simplify from "simplify-js";
import { useBillboardHook } from "@/components/context/BillboardContext";
import SearchMapSelector from "@/components/common/Selectors/SearchMapSelector";
const mapContainerStyle = {
  width: "100%",
  height: "100vh",
};

const defaultCenter = {
  lat: 33.4484, // Default center (Phoenix, Arizona)
  lng: -112.074,
};
const defaultPlaceId = "ChIJy3mhUO0SK4cRrBtKNfjHaYw" //(Phoenix, Arizona)

const defaultNeLat = 33.748;
const defaultNeLng = -111.836;
const defaultSwLat = 33.148;
const defaultSwLng = -112.574;


const BillboardMap = () => {
  const {
    getBillboardById,
    updateBounds, // ✅ Updated hook function
  } = useBillboardHook();

  const searchInputRef = useRef(null);
  const { isLoaded } = useGoogleMaps();
  const searchParams = useSearchParams();
  const isMax768 = useMediaQuery({ maxWidth: 768 })

  const mapRef = useRef(null);;
  const dataLayerRef = useRef(null);
  // ← NEW: store the google.maps.Polygon for point‑in‑poly tests
  const polygonRef = useRef(null);
  const [polygonBounds, setPolygonBounds] = useState(null);

  const [selectedBillboard, setSelectedBillboard] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("map");
  const mediaTypeOptions = [
    // {
    //   name: "All"
    // },
    {
      name: "For Rent"
    },
    {
      name: "For Sale"
    },
    {
      name: "Sold"
    },
  ]
  const [selectedMediaType, setSelectedMediaType] = useState(mediaTypeOptions[0]?.name)

  // read params
  const locationParam = searchParams.get("location") ?? `${defaultCenter?.lat},${defaultCenter?.lng}`;
  const zoomParam = searchParams.get("zoom") ?? "5"
  const placeId = searchParams.get("placeId") ?? defaultPlaceId

  const [lat, lng] = locationParam.split(",").map(Number);
  const {
    billboards: billboardData,
    isLoading,
    removeBoundaries,
    setRemoveBoundaries,
    setNeLat, setNeLng, setSwLat, setSwLng,
  } = useNearbyBillboards(selectedMediaType, placeId, lat, lng, 20, 1);

  // const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, text: "" });

  // const handleMapClick = (e) => {
  //   // if we have no polygon drawn, nothing to remove
  //   if (!polygonRef.current) return;

  //   const clickedLatLng = e.latLng; // a google.maps.LatLng
  //   const google = window.google;

  //   // containsLocation returns true if the click was INSIDE the polygon
  //   const inside = google.maps.geometry.poly.containsLocation(
  //     clickedLatLng,
  //     polygonRef.current
  //   );

  //   if (!inside) {
  //     // clicked outside → clear polygon and refetch all
  //     handleRemoveBoundary();
  //   }
  // };

  // const handleMapMouseMove = (e) => {
  //   if (!e.domEvent || !e.latLng) return;
  //   const { clientX, clientY } = e.domEvent;

  //   // If we have a polygon, and the cursor is INSIDE it, hide tooltip
  //   if (
  //     polygonRef.current &&
  //     window.google.maps.geometry.poly.containsLocation(
  //       e.latLng,
  //       polygonRef.current
  //     )
  //   ) {
  //     setTooltip((t) => t.visible ? { ...t, visible: false } : t);
  //     return;
  //   }

  //   // Otherwise show it just offset from the pointer
  //   setTooltip({
  //     visible: true,
  //     x: clientX + 10,
  //     y: clientY + 10,
  //     text: "Click outside to remove boundary",
  //   });
  // };

  // const handleMapMouseOut = () => {
  //   setTooltip((t) => (t.visible ? { ...t, visible: false } : t));
  // };

  // helper: clear any existing boundary layer
  const clearBoundary = () => {
    dataLayerRef.current?.setMap(null);
    polygonRef.current = null;
    setPolygonBounds(null);
  };

  const handleMarkerClick = (billboard) => {
    setSelectedBillboard(billboard);
  };

  const handleSidebarClick = useCallback((billboard) => {
    setSelectedBillboard(billboard);
    if (mapRef.current) {
      mapRef.current.panTo({
        lat: billboard?.location?.coordinates[1],
        lng: billboard?.location?.coordinates[0],
      });
    }
  }, []);

  // helper: fetch GeoJSON polygon from OSM Nominatim and draw it
  const fetchAndDrawPolygon = (map, name) => {
    if (removeBoundaries) {
      clearBoundary();
      return;
    }

    fetch(
      `https://nominatim.openstreetmap.org/search?format=json&polygon_geojson=1&limit=1&q=${encodeURIComponent(
        name
      )}`
    )
      .then((r) => r.json())
      .then((results) => {
        if (!results?.[0]?.geojson) {
          clearBoundary();
          return;
        }
        const geojson = results[0].geojson;
        // — remove old
        dataLayerRef.current?.setMap(null);

        // — draw Data layer
        const dataLayer = new google.maps.Data({ map });
        dataLayer.addGeoJson({
          type: "Feature",
          properties: {},
          geometry: geojson,
        });
        dataLayer.setStyle({
          strokeColor: "#0000FF",
          strokeWeight: 2,
          fillOpacity: 0,
        });
        dataLayerRef.current = dataLayer;

        // — build Polygon paths
        let paths = [];
        if (geojson.type === "Polygon") {
          paths = [
            geojson?.coordinates[0].map(([lng, lat]) => ({ lat, lng })),
          ];
        }
        else if (geojson.type === "MultiPolygon") {
          paths = geojson.coordinates.map((poly) =>
            poly[0].map(([lng, lat]) => ({ lat, lng }))
          );
        }

        let simplified = simplify(paths, 0.009, true);
        if (simplified.length < 3) {  // Fallback to original data if simplified is invalid
          console.warn("Simplified coordinates too few, using original data.");
          simplified = paths;
        }
        const simplifiedCoordinates = simplified.map(([lng, lat]) => ({ lat, lng }))
        // console.log("simplifiedCoordinates: ", simplifiedCoordinates)
        // Create a Google Map Polygon with the simplified coordinates
        polygonRef.current = new google.maps.Polygon({
          paths: simplifiedCoordinates,
          strokeWeight: 0,
          fillOpacity: 0,
        });

        // polygonRef.current.setMap(map);

        // — compute its bounds
        const bounds = new google.maps.LatLngBounds();
        paths.flat().forEach((pt) => bounds.extend(pt));
        setPolygonBounds(bounds);

        // — fit map to that boundary
        map.fitBounds(bounds);
        updateBounds(
          bounds.getNorthEast().lat(),
          bounds.getNorthEast().lng(),
          bounds.getSouthWest().lat(),
          bounds.getSouthWest().lng()
        );
      })
      .catch(clearBoundary);
  };

  // 1️⃣ onLoad: center & fit true geometry bounds
  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;

    if (!locationParam || !zoomParam) {
      map.setCenter(defaultCenter);
      map.setZoom(5);
      clearBoundary()
      return
    }

    const [lat, lng] = locationParam.split(",").map(Number);
    const zoom = parseInt(zoomParam, 10);
    const google = window.google;

    const fallback = () => {
      map.setCenter({ lat, lng });
      map.setZoom(zoom);
      clearBoundary()
    };

    // 1a) if we have a placeId, use PlacesService
    if (placeId && google.maps.places) {
      const svc = new google.maps.places.PlacesService(map);
      svc.getDetails(
        { placeId, fields: ["geometry", "name", "formatted_address"] },
        (place, status) => {
          if (
            status === google.maps.places.PlacesServiceStatus.OK &&
            place.geometry &&
            place.name
          ) {
            // try polygon draw by name
            fetchAndDrawPolygon(map, place.name);
          }
          else {
            fallback();
          }
        }
      );
    }
    // 1b) fallback: reverse-geocode for a viewport or bbox, then draw that polygon name
    else {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode(
        { location: { lat, lng } },
        (results, status) => {
          if (
            status === "OK" &&
            results?.[0]?.geometry
          ) {
            const res = results[0];
            // try admin area name
            const placeName =
              res.address_components
                .filter((c) =>
                  [
                    "administrative_area_level_1",
                    "administrative_area_level_2",
                    "country",
                  ].includes(c.types[0])
                )
                .map((c) => c.long_name)
                .join(", ") || res.formatted_address;
            fetchAndDrawPolygon(map, placeName);
          } else {
            fallback();
          }
        }
      );
    }
  }, [locationParam, zoomParam, placeId]);

  // --- inside BillboardMap, alongside your other useEffects ---
  useEffect(() => {
    if (!mapRef.current) return;

    // 1) parse the fresh params
    const [newLat, newLng] = locationParam.split(",").map(Number);
    const newZoom = parseInt(zoomParam, 10);

    // 2) clear any old boundary
    clearBoundary();

    // 3) recenter & zoom
    mapRef.current.setCenter({ lat: newLat, lng: newLng });
    mapRef.current.setZoom(newZoom);

    // 4) if we have a placeId, fetch & draw that polygon again
    if (placeId && window.google?.maps?.places) {
      const svc = new window.google.maps.places.PlacesService(mapRef.current);
      svc.getDetails(
        { placeId, fields: ["name"] },
        (place, status) => {
          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            place.name
          ) {
            fetchAndDrawPolygon(mapRef.current, place.name);
          }
        }
      );
    }
  }, [locationParam, zoomParam, placeId]);


  // 2️⃣ keep your existing handleMapIdle + markers + infoWindows …
  const handleMapIdle = useCallback(() => {
    const m = mapRef.current;
    if (!m) return;
    const bounds = m.getBounds();
    if (!bounds) return;

    const ne = bounds.getNorthEast();
    const sw = bounds.getSouthWest();

    if (removeBoundaries) {
      // ─── viewport mode: fetch by box
      setNeLat(ne.lat());
      setNeLng(ne.lng());
      setSwLat(sw.lat());
      setSwLng(sw.lng());
    } else {
      // ─── place‑mode: still fit polygon & call updateBounds(…) as you had
      updateBounds(
        ne.lat(), ne.lng(),
        sw.lat(), sw.lng()
      );
    }
  }, [removeBoundaries, updateBounds]);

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
      billboard = billboard?.data;
      console.log("The Billboard is ", billboard);
      if (billboard) {
        setSelectedBillboard(billboard);
        setIsDialogOpen(true);
        mapRef.current.panTo({
          lat: billboard?.location?.coordinates?.[1],
          lng: billboard?.location?.coordinates?.[0],
        });
      }
    } catch (err) {
      // console.error(err);
    }
  };


  const handleRemoveBoundary = async () => {
    // 1) if we have a polygon, snap the map to exactly that box
    if (polygonBounds && mapRef.current) {
      mapRef.current.fitBounds(polygonBounds);

      // seed our viewport‐mode bounds so the first fetch happens immediately
      const ne = polygonBounds.getNorthEast();
      const sw = polygonBounds.getSouthWest();
      setNeLat(ne.lat());
      setNeLng(ne.lng());
      setSwLat(sw.lat());
      setSwLng(sw.lng());
    }

    // 2) now clear out the drawn boundary
    clearBoundary();

    // 3) flip us into viewport mode
    setRemoveBoundaries(true);
  }

  // new effect: whenever we switch into “all data” mode, fit the map to every marker
  useEffect(() => {
    if (!removeBoundaries || !mapRef.current || !polygonRef.current || billboardData.length === 0) return;

    const bounds = new window.google.maps.LatLngBounds();
    billboardData.forEach((bb) => {
      bounds.extend({
        lat: bb.location.coordinates[1],
        lng: bb.location.coordinates[0],
      });
    });
    mapRef.current.fitBounds(bounds);
  }, [handleRemoveBoundary, removeBoundaries, billboardData]);

  // watch for billboardId or location on mount
  useEffect(() => {
    if (!mapRef.current) return;
    const bid = searchParams.get("billboardId");
    if (bid) { fetchBillboardById(bid); return; }
    // else location is handled in onLoad
  }, [searchParams]);

  useEffect(() => {
    if (removeBoundaries) {
      clearBoundary()
      dataLayerRef.current?.setMap(null);
      polygonRef.current = null;
    }
  }, [handleRemoveBoundary, removeBoundaries])


  if (!isLoaded) return <div className="w-full h-[90vh] flex items-center justify-center">
    <LuLoaderCircle className="animate-spin text-blue-500 size-[40px]" />
  </div>;

  return (
    <>
      <div className="w-full flex bg-gray-200 justify-center px-6 items-center max-miniMobile:px-0 max-miniMobile:pr-[6px]">
        <LocationSelector
          isSearchPage={true}
          setRemoveBoundaries={setRemoveBoundaries}
          className={
            "!border-2 !border-gray-400 text-sm !w-full bg-white rounded-lg max-w-[900px]"
          }
        />
        <SearchMapSelector className="max-miniMobile:w-[120px]" options={mediaTypeOptions} selectedValue={selectedMediaType} setSelectedValue={setSelectedMediaType} />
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
            <p className="text-sm">{billboardData?.length} Locations</p>
          </div>
          <div className="px-[1rem]">
            {selectedBillboard?._id && (
              <SingleBox
                key={selectedBillboard._id}
                billboard={selectedBillboard}
                isSelected={true}
              />
            )}
            {billboardData && billboardData?.map((billboard, ind) => (
              <SingleBox
                key={billboard?._id}
                billboard={billboard}
                handleSidebarClick={handleSidebarClick}
                index={ind}
                isSelected={false}
              />
            ))}
          </div>
        </div>

        <div className={`${selectedMode == "map" ? "flex " : "hidden"} w-full`}>
          {/* {tooltip.visible && (
            <div
              className="pointer-events-none bg-white px-2 py-1 text-xs rounded shadow max-w-[150px] text-center"
              style={{
                position: "fixed",
                left: tooltip.x,
                top: tooltip.y,
                zIndex: 9999,
              }}
            >
              {tooltip.text}
            </div>
          )} */}
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            defaultCenter={defaultCenter}
            zoom={5}
            options={{
              gestureHandling: isMax768 ? 'greedy' : 'auto',
              zoomControl: true
            }}
            onLoad={handleMapLoad}
            onIdle={handleMapIdle} // ✅ Fetch data when map stops moving
          // onClick={handleMapClick}         // your outside-click handler
          // onMouseIn={handleMapMouseMove}
          // onMouseOut={handleMapMouseOut}
          >
            {billboardData && billboardData?.map((billboard) => (
              <Marker
                key={billboard?._id}
                position={{
                  lat: billboard?.location?.coordinates?.[1],
                  lng: billboard?.location?.coordinates?.[0],
                }}
                onClick={() => handleMarkerClick(billboard)}
                icon={{
                  url:
                    selectedBillboard?._id === billboard?._id
                      ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                      : "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                }}
              />
            ))}

            {selectedBillboard && (
              <InfoWindow
                position={{
                  lat: selectedBillboard?.location?.coordinates?.[1],
                  lng: selectedBillboard?.location?.coordinates?.[0],
                }}
                onCloseClick={() => setSelectedBillboard(null)}
              >
                <div
                  onClick={handleInfoWindowClick}
                  className="flex gap-2 cursor-pointer"
                >
                  <Image
                    src={`https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${selectedBillboard?.location?.coordinates?.[1]},${selectedBillboard?.location?.coordinates?.[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
                    alt="Billboard Location"
                    className="rounded-lg w-[8rem] mt-2"
                    width={300}
                    height={150}
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-[16px] font-bold">
                      {selectedBillboard?.title}
                    </h3>
                    <p className="text-xs">{selectedBillboard?.description}</p>
                    <div className="w-full">
                      <ul>
                        <li className="font-semibold text-xs text-gray-600">
                          State :{" "}
                          <span className="font-normal">
                            {selectedBillboard?.location?.state}
                          </span>
                        </li>
                        <li className="font-semibold text-xs text-gray-600">
                          City :{" "}
                          <span className="font-normal">
                            {selectedBillboard?.location?.city}
                          </span>
                        </li>
                        <li className="font-semibold text-xs text-gray-600">
                          Type :{" "}
                          <span className="font-normal">
                            {selectedBillboard?.mediaType?.[0] || "N/A"}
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

            {!removeBoundaries && <button onClick={() => handleRemoveBoundary()} className="!text-black/90 px-[20px] h-[40px] flex items-center justify-center bg-white absolute m-[10px] right-[60px] shadow-md cursor-pointer hover:!text-black max-mobile:bottom-[190px] max-mobile:left-[0px] max-mobile:right-auto">Remove Boundary</button>}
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
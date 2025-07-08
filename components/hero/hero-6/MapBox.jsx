"use client";
import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { formatWithCommas } from "@/utils/index";
import { CiMap, CiBoxList } from "react-icons/ci";
import { GoogleMap, Marker, OverlayView } from "@react-google-maps/api";
import { useSearchParams } from "next/navigation";
import useNearbyBillboards from "@/hooks/useNearbyBillboards";
import SearchSideBar from "./SearchSideBar";
import StreetViewDialogue from "./StreetViewDialogue";
import LocationSelector from "../../common/LocationSelector";
import { useMediaQuery } from "react-responsive";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import Image from "next/image";
import { LuLoaderCircle } from "react-icons/lu";
import simplify from "simplify-js";
import { useBillboardHook } from "@/components/context/BillboardContext";
import SearchMapSelector from "@/components/common/Selectors/SearchMapSelector";
import MultipleSelector from "@/components/common/Selectors/MultipleSelector";
import InfoWindow from "./InfoWindow";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";
const mapContainerStyle = {
  width: "100%",
  height: "100vh",
};

const defaultCenter = {
  lat: 33.4484, // Default center (Phoenix, Arizona)
  lng: -112.074,
};
const defaultPlaceId = "ChIJy3mhUO0SK4cRrBtKNfjHaYw"; //(Phoenix, Arizona)

const listingTypeOptions = [
  // {
  //   name: "All"
  // },
  {
    name: "For Rent",
  },
  {
    name: "For Sale",
  },
  {
    name: "Sold",
  },
];
[
  { mediaType: "Poster" },
  { mediaType: "Junior Bulletin" },
  { mediaType: "Junior Poster" },
  { mediaType: "Permanent Bulletin" },
  { mediaType: "Rotary Bulletin" },
  { mediaType: "Street Furniture" },
];
const mediaTypeOptions = [
  { name: "Poster" },
  { name: "Junior Bulletin" },
  { name: "Junior Poster" },
  { name: "Permanent Bulletin" },
  { name: "Rotary Bulletin" },
  { name: "Street Furniture" },
];
// const mediaTypeOptions = [
//   { name: "Billboard" },
//   { name: "Street Furniture" },
//   { name: "Mobile Billboard" },
//   { name: "Wallscape" },
//   { name: "Transit Display" },
//   { name: "Mall Display" },
//   { name: "Digital Billboard" },
//   { name: "Other" },
//   { name: "Vinyl Billboard" },
//   { name: "Bus Shelter" },
//   { name: "Digital Poster" },
//   { name: "Digital Bulletin" },
//   { name: "Vinyl Bulletin" },
//   { name: "Static" },
//   { name: "Static Poster" },
//   { name: "Street Poster" },
//   { name: "Permanent Bulletin" },
//   { name: "Junior Bulletin" },
//   { name: "Rotary Bulletin" },
//   { name: "Poster" },
//   { name: "Junior Poster" },
// ];

const BillboardMap = () => {
  const {
    getBillboardById,
    // updateBounds, // ✅ Updated hook function
  } = useBillboardHook();
  const { isLoaded } = useGoogleMaps();
  const searchParams = useSearchParams();
  const isMax768 = useMediaQuery({ maxWidth: 768 });
  const [neVertex, setNeVertex] = useState(null);
  const btnOverlayRef = useRef(null);
  const mapRef = useRef(null);
  const dataLayerRef = useRef(null);
  // ← NEW: store the google.maps.Polygon for point‑in‑poly tests
  const polygonRef = useRef(null);
  const [polygonBounds, setPolygonBounds] = useState(null);

  const [selectedBillboard, setSelectedBillboard] = useState(null);
  const [showInfoWindow, setShowInfoWindow] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("map");

  // const [selectedListingType, setSelectedListingType] = useState(listingTypeOptions[0]?.name)
  const allMediaTypes = mediaTypeOptions?.map((opt) => opt?.name);
  const [selectedMediaTypes, setSelectedMediaTypes] = useState(allMediaTypes);

  // awais code //
  const [mapClickTrigger, setMapClickTrigger] = useState(0);

  // read params
  const locationParam =
    searchParams.get("location") ??
    `${defaultCenter?.lat},${defaultCenter?.lng}`;
  const zoomParam = searchParams.get("zoom") ?? "5";
  const [zoomLevel, setZoomLevel] = useState(parseInt(zoomParam, 10));
  const placeId = searchParams.get("placeId") ?? defaultPlaceId;

  const [lat, lng] = locationParam.split(",").map(Number);

  const mediaTypesForHook = useMemo(
    () =>
      selectedMediaTypes.length === allMediaTypes.length
        ? ["All"]
        : selectedMediaTypes,
    [selectedMediaTypes, allMediaTypes.length]
  );

  const {
    billboards: billboardData,
    isLoading,
    totalCount: totalBillboardsData,
    removeBoundaries,
    setRemoveBoundaries,
    setNeLat,
    setNeLng,
    setSwLat,
    setSwLng,
  } = useNearbyBillboards(mediaTypesForHook, placeId, lat, lng, 100, 1);

  // helper: clear any existing boundary layer
  const clearBoundary = () => {
    dataLayerRef.current?.setMap(null);
    polygonRef.current = null;
    setPolygonBounds(null);
    setNeVertex(null);
  };

  const handleMarkerClick = (billboard) => {
    setSelectedBillboard(billboard);
    setShowInfoWindow(true);
  };

  const handleSidebarClick = useCallback((billboard) => {
    setShowInfoWindow(false);
    setSelectedBillboard(null); // 🛑 Hide InfoWindow first

    if (billboard) {
      // Wait a moment to allow InfoWindow to close before opening new one
      setTimeout(() => {
        setSelectedBillboard(billboard);

        if (mapRef.current) {
          mapRef.current.panTo({
            lat: billboard?.location?.coordinates[1],
            lng: billboard?.location?.coordinates[0],
          });
        }
      }, 100); // optional short delay to prevent race condition
    }
  }, []);

  // const handleSidebarClick = useCallback((billboard) => {
  //   if (billboard) {
  //     setSelectedBillboard(billboard);
  //     if (mapRef.current) {
  //       mapRef.current.panTo({
  //         lat: billboard?.location?.coordinates[1],
  //         lng: billboard?.location?.coordinates[0],
  //       });
  //     }
  //   }
  // }, []);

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
          strokeColor: "Black",
          strokeWeight: 2,
          fillOpacity: 0.1,
          fillColor: "Black",
        });
        dataLayerRef.current = dataLayer;

        // build raw coords array
        let paths = [];
        if (geojson.type === "Polygon") {
          paths = [geojson.coordinates[0].map(([lng, lat]) => ({ lat, lng }))];
        } else {
          paths = geojson.coordinates.map((poly) =>
            poly[0].map(([lng, lat]) => ({ lat, lng }))
          );
        }

        // simplify the outer ring only
        let simplified = simplify(paths[0], 0.02, false);
        if (simplified.length < 3) simplified = paths[0];

        // compute the “true” NE vertex of the simplified ring:
        let neVertex = simplified.reduce((best, pt) => {
          if (!best) return pt;
          // pick the point with the larger latitude; if tie, larger longitude
          if (pt.lat > best.lat || (pt.lat === best.lat && pt.lng > best.lng)) {
            return pt;
          }
          return best;
        }, null);

        setNeVertex(neVertex);

        // keep an invisible polygon for future hit‐tests if you like
        polygonRef.current = new google.maps.Polygon({
          paths: simplified,
          strokeWeight: 0,
          fillOpacity: 0,
        });

        // finally fit & update bounds
        const bounds = new google.maps.LatLngBounds();
        paths.flat().forEach((pt) => bounds.extend(pt));
        setPolygonBounds(bounds);

        // — fit map to that boundary
        map.fitBounds(bounds);
        // updateBounds(
        //   bounds.getNorthEast().lat(),
        //   bounds.getNorthEast().lng(),
        //   bounds.getSouthWest().lat(),
        //   bounds.getSouthWest().lng()
        // );
      })
      .catch(clearBoundary);
  };
  //call backs
  const handleMapClick = useCallback(() => {
    // Only close on mobile or if user clicks outside info window
    if (isMax768 || !showInfoWindow) {
      setShowInfoWindow(false);
      setSelectedBillboard(null);
    }
  }, [isMax768, showInfoWindow]);

  const handleMapDragEnd = useCallback(() => {
    if (isMax768) {
      setShowInfoWindow(false);
      setSelectedBillboard(null);
    }
  }, [isMax768]);

  // 1️⃣ onLoad: center & fit true geometry bounds
  const handleMapLoad = useCallback(
    (map) => {
      mapRef.current = map;

      if (!locationParam || !zoomParam) {
        map.setCenter(defaultCenter);
        map.setZoom(5);
        clearBoundary();
        return;
      }

      const [lat, lng] = locationParam.split(",").map(Number);
      const zoom = parseInt(zoomParam, 10);
      const google = window.google;

      const fallback = () => {
        map.setCenter({ lat, lng });
        map.setZoom(zoom);
        clearBoundary();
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
            } else {
              fallback();
            }
          }
        );
      }
      // 1b) fallback: reverse-geocode for a viewport or bbox, then draw that polygon name
      else {
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
          if (status === "OK" && results?.[0]?.geometry) {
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
        });
      }
    },
    [locationParam, zoomParam, placeId]
  );

  // --- inside BillboardMap, alongside your other useEffects ---
  useEffect(() => {
    if (!mapRef.current) return;
    console.log("The New PlaceId is ", placeId);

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
      svc.getDetails({ placeId, fields: ["name"] }, (place, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          place.name
        ) {
          fetchAndDrawPolygon(mapRef.current, place.name);
        }
      });
    }

    if (placeId && placeId !== defaultPlaceId && billboardData?.length > 0) {
      handleSidebarClick(billboardData[0]);
    }
  }, [locationParam, zoomParam, placeId, mapRef.current]);

  // 2️⃣ keep your existing handleMapIdle + markers + infoWindows …
  const handleMapIdle = useCallback(() => {
    const m = mapRef.current;
    if (!m) return;
    const bounds = m.getBounds();
    if (!bounds) return;

    const ne = bounds.getNorthEast();
    const sw = bounds.getSouthWest();

    setNeLat(ne.lat());
    setNeLng(ne.lng());
    setSwLat(sw.lat());
    setSwLng(sw.lng());
    // updateBounds(
    //   ne.lat(), ne.lng(),
    //   sw.lat(), sw.lng()
    // );
  }, [removeBoundaries]);

  const handleInfoWindowClick = () => {
    // toast.success("Clicked!")
    console.log("selectedBillboard: ", selectedBillboard);
    if (selectedBillboard) {
      setIsDialogOpen(true);
    }
    return;
  };

  const fetchBillboardById = async (id) => {
    try {
      let billboard = await getBillboardById(id);
      billboard = billboard?.data;

      if (billboard) {
        // Wait a moment to allow InfoWindow to close before opening new one
        setTimeout(() => {
          setSelectedBillboard(billboard);

          if (mapRef.current) {
            mapRef.current.panTo({
              lat: billboard?.location?.coordinates[1],
              lng: billboard?.location?.coordinates[0],
            });
          }
          setIsDialogOpen(true);
          // handleSidebarClick();
        }, 100);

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
  };

  // new effect : whenever we switch into “all data” mode, fit the map to every marker
  useEffect(() => {
    if (
      !removeBoundaries ||
      !mapRef?.current ||
      !polygonRef?.current ||
      billboardData?.length === 0
    )
      return;

    const bounds = new window.google.maps.LatLngBounds();
    billboardData?.forEach((bb) => {
      bounds.extend({
        lat: bb?.location?.coordinates?.[1],
        lng: bb?.location?.coordinates?.[0],
      });
    });
    mapRef.current.fitBounds(bounds);
  }, [handleRemoveBoundary, removeBoundaries, billboardData?.length]);

  // watch for billboardId or location on mount
  useEffect(() => {
    if (!mapRef.current) return;
    const bid = searchParams.get("billboardId");
    if (bid) {
      fetchBillboardById(bid);
      return;
    }
    // else location is handled in onLoad
  }, [searchParams, mapRef?.current]);

  useEffect(() => {
    if (removeBoundaries) {
      clearBoundary();
      dataLayerRef.current?.setMap(null);
      polygonRef.current = null;
    }
  }, [handleRemoveBoundary, removeBoundaries]);

  if (!isLoaded)
    return (
      <div className="w-full h-[90vh] flex items-center justify-center">
        <LuLoaderCircle className="animate-spin text-blue-500 size-[40px]" />
      </div>
    );

  return (
    <>
      <div className="w-full flex bg-white px-3 items-center border-t border-b h-auto max-mobile:!px-[10px] max-mobile:flex-col  max-mobile:h-[110px] max-mobile:!items-start">
        <LocationSelector
          isSearchPage={true}
          setRemoveBoundaries={setRemoveBoundaries}
          className={
            "border text-sm !w-full hidden md:flex rounded-[4px] bg-white max-w-[900px] max-mobile:min-h-[40px] max-mobile:max-h-[40px]"
          }
        />
        <MultipleSelector
          className="h-[40px] w-fit"
          options={mediaTypeOptions}
          selectedValues={selectedMediaTypes}
          setSelectedValues={setSelectedMediaTypes}
        />
        {/* <SearchMapSelector
          className="h-[40px] max-miniMobile:w-[120px]"
          options={listingTypeOptions} selectedValue={selectedListingType} setSelectedValue={setSelectedListingType}
        /> */}
      </div>
      <div className="flex h-[calc(100vh-130px)] max-md:h-[calc(100vh-170px)] max-mobile:h-[calc(100vh-225px)]">
        <SearchSideBar
          isLoading={isLoading}
          selectedMode={selectedMode}
          billboardData={billboardData}
          totalBillboardsData={totalBillboardsData}
          selectedBillboard={selectedBillboard}
          handleSidebarClick={handleSidebarClick}
          handleInfoWindowClick={handleInfoWindowClick}
        />
        <div className={`${selectedMode == "map" ? "flex " : "hidden"} w-full`}>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            defaultCenter={defaultCenter}
            zoom={5}
            options={{
              gestureHandling: isMax768 ? "greedy" : "auto",
              zoomControl: true,
              mapTypeControl: false,
              minZoom: 10,
            }}
            onLoad={handleMapLoad}
            onIdle={handleMapIdle} // ✅ Fetch data when map stops moving
            onClick={handleMapClick} // Add this
            onDragEnd={handleMapDragEnd} // Add this
          >
            {billboardData &&
              billboardData?.map((billboard) => (
                <OverlayView
                  key={billboard._id}
                  position={{
                    lat: billboard.location.coordinates[1],
                    lng: billboard.location.coordinates[0],
                  }}
                  mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                >
                  <div
                    onClick={() => handleMarkerClick(billboard)}
                    className="relative flex items-center justify-center cursor-pointer"
                  >
                    <div className="w-max bg-red-700 px-2 py-1 text-white rounded-full flex items-center justify-center text-[12px] shadow-md">
                      ${billboard.price}
                    </div>
                    <div className="absolute bottom-[-4px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-red-700" />
                  </div>
                </OverlayView>
              ))}

            {selectedBillboard && showInfoWindow && (
              <InfoWindow
                seletedLat={selectedBillboard?.location?.coordinates?.[1]}
                selectedLng={selectedBillboard?.location?.coordinates?.[0]}
                setSelectedBillboard={setSelectedBillboard}
                data={selectedBillboard}
                handleSidebarClick={handleSidebarClick}
                handleInfoWindowClick={handleInfoWindowClick}
              />
            )}

            {!removeBoundaries && neVertex && (
              <OverlayView
                position={neVertex}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              >
                <div
                  onClick={handleRemoveBoundary}
                  className="w-[40px] h-[40px] flex items-center justify-center bg-black text-white rounded-full p-1 shadow-lg cursor-pointer"
                >
                  <IoClose className="size-[30px]" />
                </div>
              </OverlayView>
            )}
            {/* {!removeBoundaries && <button onClick={() => handleRemoveBoundary()} className="!text-black/90 px-[20px] h-[40px] flex items-center justify-center bg-white absolute m-[10px] right-[60px] shadow-md cursor-pointer hover:!text-black max-mobile:bottom-[190px] max-mobile:left-[0px] max-mobile:right-auto">Remove Boundary</button>} */}
          </GoogleMap>
        </div>
      </div>
      <div className="mt-28 mb:mt-[0rem]">
        <div className=" md:hidden fixed flex justify-center z-50 w-full bottom-0 p-2 text-white">
          <div className="w-max text-blue-800 p-2 bg-white rounded-lg border-[1px] border-gray-[300px]">
            <button
              onClick={() => {
                setSelectedMode("map");
              }}
              className={`${
                selectedMode == "map" ? "hidden" : ""
              } px-4 flex gap-2 text-lg  items-center rounded-lg !font-cooper `}
            >
              <CiMap size={20} />
              Map
            </button>
            <button
              onClick={() => {
                setSelectedMode("list");
              }}
              className={`${
                selectedMode == "list" ? " hidden" : ""
              } px-4 flex gap-2 text-lg items-center rounded-lg !font-cooper `}
            >
              <CiBoxList className="text-blue-800" size={20} />
              List
            </button>
          </div>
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

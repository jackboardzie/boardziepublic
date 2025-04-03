import React, { useEffect, useState } from "react";
import useBillboards from "../../../hooks/useBillboards"; // ✅ Import hook

const BillboardMap = () => {
  const [map, setMap] = useState(null);
  const [selectedBillboard, setSelectedBillboard] = useState(null);

  // ✅ Use React Query hook to fetch billboards
  const { billboards, isLoading } = useBillboards();

  useEffect(() => {
    // Load Google Maps
    window.initMap = () => {
      const mapInstance = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 40.7128, lng: -74.006 }, // Default to NYC
        zoom: 12,
      });

      setMap(mapInstance);
    };

    // Load script dynamically
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}&callback=initMap`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // 🔥 Effect to update markers when billboards are fetched
  useEffect(() => {
    if (!map || isLoading || !billboards.length) return;

    billboards.forEach((board) => {
      const marker = new google.maps.Marker({
        position: { lat: board.location.lat, lng: board.location.lng },
        map,
        title: board.name,
      });

      marker.addListener("click", () => {
        setSelectedBillboard(board);
        map.setCenter({ lat: board.location.lat, lng: board.location.lng });
      });
    });
  }, [map, billboards, isLoading]);

  // Handle clicking sidebar billboard
  const handleBillboardClick = (billboard) => {
    if (map) {
      setSelectedBillboard(billboard);
      map.setCenter({ lat: billboard.location.lat, lng: billboard.location.lng });
      map.setZoom(15);
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-100 p-4 overflow-auto  h-screen">
        <h2 className="text-xl font-bold text-blue-500 mb-4">Billboards & OOH Advertising Locations</h2>

        {isLoading ? (
          <p>Loading billboards...</p>
        ) : (
          <ul>
            {billboards.map((board) => (
              <li
                key={board._id}
                className={`p-2 mb-2 cursor-pointer rounded-md ${
                  selectedBillboard?._id === board._id ? "bg-blue-500 text-white" : "bg-white"
                }`}
                onClick={() => handleBillboardClick(board)}
              >
                {board.title} - {board.location.city}, {board.location.country}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Map */}
      <div id="map" className="w-3/4 h-screen"></div>
    </div>
  );
};

export default BillboardMap;

'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    GoogleMap,
    Libraries,
    Marker
} from '@react-google-maps/api';
import { Switch } from '@/components/ui/switch';
import { FormDataTypes, LocationTypes } from './types';
import { useMediaQuery } from 'react-responsive'
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
// Move libraries array outside component to avoid LoadScript warning
const GOOGLE_MAPS_LIBRARIES: Libraries = ['places'];

interface LocationInputFormProps {
    className?: string;
    onLocationSelected?: (location: LocationTypes) => void;
    initialLocation?: LocationTypes;
    error?: string;
    isOptional?: boolean
}

const defaultCenter = { lat: 39.8283, lng: -98.5795 }; // roughly center of the US

export default function LocationInputForm({
    className,
    onLocationSelected,
    initialLocation,
    error,
    isOptional = false
}: LocationInputFormProps) {
    const searchInputRef = useRef<HTMLInputElement>(null);
    const isMax768 = useMediaQuery({ maxWidth: 768 })
    const { isLoaded } = useGoogleMaps();

    // If an initial location is provided, use it; otherwise, start with null.
    const [selectedLocation, setSelectedLocation] = useState<LocationTypes | null>(initialLocation || null);
    // Use initialLocation for center if available; if not, defaultCenter.
    const [mapCenter, setMapCenter] = useState(initialLocation ?
        { lat: initialLocation.latitude, lng: initialLocation.longitude } : defaultCenter);
    // Map visibility is set to true if there's an initial location; otherwise, false.
    const [mapVisible, setMapVisible] = useState(!!initialLocation);

    useEffect(() => {
        if (
            !isLoaded ||
            !searchInputRef.current ||
            !window.google ||
            !window.google.maps ||
            !window.google.maps.places
        )
            return;

        const autocomplete = new window.google.maps.places.Autocomplete(
            searchInputRef.current,
            {
                types: ['geocode'], // Limit to address results
                componentRestrictions: { country: 'us' }, // Modify as needed
            }
        );

        autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();
            if (!place.geometry || !place.geometry.location) {
                console.error('No location data found');
                return;
            }

            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();

            let country = '';
            let state = '';
            let city = '';

            if (place.address_components) {
                place.address_components.forEach(component => {
                    if (component.types.includes('country')) {
                        country = component.long_name;
                    }
                    if (component.types.includes('administrative_area_level_1')) {
                        state = component.long_name;
                    }
                    if (component.types.includes('locality')) {
                        city = component.long_name;
                    }
                    if (!city && (component.types.includes('sublocality') || component.types.includes('administrative_area_level_2'))) {
                        city = component.long_name;
                    }
                });
            }

            // Fallback: If city is still empty, default to state (or modify as needed)
            if (!city) {
                city = state;
            }

            const newLocation: LocationTypes = {
                type: 'Point',
                coordinates: [lng, lat],
                country,
                state,
                city,
                address: place.formatted_address || '',
                latitude: lat,
                longitude: lng,
            };

            setSelectedLocation(newLocation);
            setMapCenter({ lat, lng });
            setMapVisible(true); // Show map once a location is selected.
            if (onLocationSelected) {
                onLocationSelected(newLocation);
            }
        });

        return () => {
            window.google.maps.event.clearInstanceListeners(autocomplete);
        };
    }, [isLoaded, onLocationSelected]);

    // Handler for marker drag end
    const handleMarkerDragEnd = (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
            const newLat = e.latLng.lat();
            const newLng = e.latLng.lng();

            let updatedLocation: LocationTypes = selectedLocation
                ? { ...selectedLocation }
                : {
                    type: 'Point',
                    coordinates: [newLng, newLat],
                    country: '',
                    state: '',
                    city: '',
                    address: '',
                    latitude: newLat,
                    longitude: newLng,
                };

            updatedLocation = {
                ...updatedLocation,
                latitude: newLat,
                longitude: newLng,
                coordinates: [newLng, newLat],
            };

            setMapCenter({ lat: newLat, lng: newLng });

            // Reverse geocode to update address and other details.
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ location: { lat: newLat, lng: newLng } }, (results, status) => {
                if (status === 'OK' && results && results[0]) {
                    updatedLocation.address = results[0].formatted_address;
                    results[0].address_components.forEach(comp => {
                        if (comp.types.includes('country')) {
                            updatedLocation.country = comp.long_name;
                        }
                        if (comp.types.includes('administrative_area_level_1')) {
                            updatedLocation.state = comp.long_name;
                        }
                        if (comp.types.includes('locality')) {
                            updatedLocation.city = comp.long_name;
                        }
                        if (!updatedLocation.city && (comp.types.includes('sublocality') || comp.types.includes('administrative_area_level_2'))) {
                            updatedLocation.city = comp.long_name;
                        }
                    });
                    // Fallback: If city is still empty, default to state (or modify as needed)
                    if (!updatedLocation?.city) {
                        updatedLocation.city = updatedLocation?.state;
                    }
                    setSelectedLocation(updatedLocation);
                    if (onLocationSelected) {
                        onLocationSelected(updatedLocation);
                    }
                } else {
                    setSelectedLocation(updatedLocation);
                    if (onLocationSelected) {
                        onLocationSelected(updatedLocation);
                    }
                }
            });
        }
    };

    // Always display a marker: if a location is selected, use it; otherwise, show one at the current center.
    const markerPosition = selectedLocation
        ? { lat: selectedLocation.latitude, lng: selectedLocation.longitude }
        : mapCenter;

    return (
        <div className={`flex flex-col gap-[5px] ${className}`}>
            <div className='flex items-center justify-between gap-[30px]'>
                <label htmlFor="location" className="text-[16px] leading-[22px] flex items-center gap-[4px] font-medium">
                    Listing Location
                    {!isOptional && <span className="text-red-500">*</span>}
                    {error && (
                        <span className='text-red-500 text-[14px] leading-[20px]'>({error})</span>
                    )}
                </label>
                {/* ShadCN UI Switch for Map Toggle */}
                <div className="flex items-center gap-2">
                    <Switch checked={mapVisible} onCheckedChange={(checked) => setMapVisible(checked)} />
                    <span>{mapVisible ? 'Hide Map' : 'Show Map'}</span>
                </div>
            </div>
            {/* Search Input */}
            <input
                ref={searchInputRef}
                type="text"
                required={isOptional ? false : true}
                placeholder="Enter location..."
                className="border border-gray-900/10 px-[12px] py-[8px] rounded-[4px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200"
            />

            {/* Embedded Google Map */}
            {isLoaded && mapVisible && (
                <div style={{ width: '100%', maxHeight: '350px', marginTop: '1rem' }}>
                    <GoogleMap
                        center={mapCenter}
                        zoom={selectedLocation ? 14 : 4}
                        options={{
                            gestureHandling: isMax768 ? 'greedy' : 'auto',
                            zoomControl: true
                        }}
                        mapContainerStyle={{ width: '100%', height: '350px' }}
                    >
                        <Marker
                            position={markerPosition}
                            draggable={true}
                            onDragEnd={handleMarkerDragEnd}
                        />
                    </GoogleMap>
                </div>
            )}

            {/* Display Selected Location Details */}
            {selectedLocation && (
                <div className="mt-4 p-4 border rounded">
                    <h3 className="font-bold mb-2">Selected Location Details:</h3>
                    <p>
                        <strong>Address:</strong> {selectedLocation.address}
                    </p>
                    <p>
                        <strong>City:</strong> {selectedLocation.city}
                    </p>
                    <p>
                        <strong>State:</strong> {selectedLocation.state}
                    </p>
                    <p>
                        <strong>Country:</strong> {selectedLocation.country}
                    </p>
                    <p>
                        <strong>Coordinates:</strong> [{selectedLocation.coordinates.join(', ')}]
                    </p>
                </div>
            )}
        </div>
    );
}

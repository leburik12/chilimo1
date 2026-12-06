// src/components/listing/LocationPicker.tsx
// Requires: npm install leaflet react-leaflet @types/leaflet
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";
import { MapPin, Crosshair, Loader2 } from "lucide-react";

// Fix Leaflet's default icon paths (common Vite/Webpack issue)
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import '@tanstack/react-start/client-only';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

const goldIcon = new L.DivIcon({
    className: "custom-gold-marker",
    html: `<div style="
        width: 28px; height: 28px;
        background: #b8860b;
        border: 3px solid #fff;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
});

function MapClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
    useMapEvents({
        click(e) {
            onPick(e.latlng.lat, e.latlng.lng);
        },
    });
    return null;
}

function FlyTo({ lat, lng }: { lat: number | null; lng: number | null }) {
    const map = useMap();
    useEffect(() => {
        if (lat != null && lng != null) {
            map.flyTo([lat, lng], 15, { duration: 0.8 });
        }
    }, [lat, lng, map]);
    return null;
}

export function LocationPicker({
    lat,
    lng,
    onChange,
    defaultCenter,
}: {
    lat: number | null;
    lng: number | null;
    onChange: (lat: number, lng: number) => void;
    defaultCenter?: { lat: number; lng: number };
}) {
    const [locating, setLocating] = useState(false);
    const center = lat != null && lng != null
        ? { lat, lng }
        : defaultCenter ?? { lat: 9.0192, lng: 38.7578 }; // Addis default

    const useMyLocation = () => {
        if (!navigator.geolocation) return;
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                onChange(pos.coords.latitude, pos.coords.longitude);
                setLocating(false);
            },
            () => setLocating(false),
            { enableHighAccuracy: true, timeout: 10000 },
        );
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">
                    Drag the pin to your exact property location
                </p>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={useMyLocation}
                    disabled={locating}
                >
                    {locating ? (
                        <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                        <Crosshair className="size-3.5" />
                    )}
                    Use my location
                </Button>
            </div>

            <div className="h-72 overflow-hidden rounded-2xl border shadow-soft">
                <MapContainer
                    center={[center.lat, center.lng]}
                    zoom={lat != null ? 15 : 12}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <MapClickHandler onPick={onChange} />
                    <FlyTo lat={lat} lng={lng} />
                    {lat != null && lng != null && (
                        <Marker
                            position={[lat, lng]}
                            icon={goldIcon}
                            draggable
                            eventHandlers={{
                                dragend: (e) => {
                                    const p = e.target.getLatLng();
                                    onChange(p.lat, p.lng);
                                },
                            }}
                        />
                    )}
                </MapContainer>
            </div>

            {lat != null && lng != null ? (
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5 text-primary" />
                    {lat.toFixed(5)}, {lng.toFixed(5)}
                </p>
            ) : (
                <p className="text-xs text-muted-foreground">
                    Tap the map or drag the pin to set the location.
                </p>
            )}
        </div>
    );
}
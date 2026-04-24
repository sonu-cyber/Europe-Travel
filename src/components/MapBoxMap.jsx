import {useEffect, useRef, useState} from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const MAPBOX_TOKEN = "pk.eyJ1IjoiZ293cmktciIsImEiOiJjbWoyZm1oMGwwMmhjM2ZzOHo2MWNnZG41In0.2OOCT5WTJj3Os0dUTo0Z7w";

export default function MapboxMap() {
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    // Initialize map
    useEffect(() => {
        if (mapRef.current) return;

        mapRef.current = L.map("map").setView([20, 0], 2);

        L.tileLayer(
            `https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=${MAPBOX_TOKEN}`,
            {
                tileSize: 512,
                zoomOffset: -1,
                attribution: "© Mapbox © OpenStreetMap",
            }
        ).addTo(mapRef.current);

        markerRef.current = L.marker([0, 0], {opacity: 0}).addTo(mapRef.current);

        // Reverse geocode on map click
        mapRef.current.on("click", (e) => {
            reverseGeocode(e.latlng.lat, e.latlng.lng);
        });
    }, [reverseGeocode]);

    // ----------------- Mapbox Autocomplete -----------------
    useEffect(() => {
        if (query.length < 2) {
            setSuggestions([]);
            return;
        }

        const fetchSuggestions = async () => {
            const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                query
            )}.json?access_token=${MAPBOX_TOKEN}&autocomplete=true&limit=5`;

            const res = await fetch(url);
            const data = await res.json();

            setSuggestions(data.features || []);
        };

        const id = setTimeout(fetchSuggestions, 300); // debounce
        return () => clearTimeout(id);
    }, [query]);

    // ----------------- Reverse Geocoding -----------------
    async function reverseGeocode(lat, lng) {
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}`;

        const res = await fetch(url);
        const data = await res.json();

        const place = data.features?.[0];
        const name = place?.place_name || "Unknown location";

        moveMarker(lat, lng, name);
    }

    // ----------------- Move Marker + Popup -----------------
    function moveMarker(lat, lng, text) {
        const map = mapRef.current;
        map.flyTo([lat, lng], 8, {duration: 1});

        markerRef.current.setLatLng([lat, lng]).setOpacity(1);
        markerRef.current.bindPopup(`<b>${text}</b>`).openPopup();
    }

    // ----------------- Select suggestion -----------------
    function handleSelect(item) {
        const [lng, lat] = item.center;
        moveMarker(lat, lng, item.place_name);

        setSuggestions([]);
        setQuery(item.place_name);
    }

    return (
        <div style={{height: "100vh", position: "relative"}}>
            {/* Search Box */}
            <div style={{position: "absolute", top: 10, left: 10, zIndex: 1000}}>
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search places…"
                    style={{
                        padding: "10px",
                        width: "260px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                    }}
                />

                {suggestions.length > 0 && (
                    <ul
                        style={{
                            background: "white",
                            width: "260px",
                            padding: 0,
                            margin: 0,
                            borderRadius: "8px",
                            boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                            listStyle: "none",
                            marginTop: "6px",
                        }}
                    >
                        {suggestions.map((item) => (
                            <li
                                key={item.id}
                                onClick={() => handleSelect(item)}
                                style={{
                                    padding: "10px",
                                    borderBottom: "1px solid #eee",
                                    cursor: "pointer",
                                }}
                            >
                                {item.place_name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* The map */}
            <div id="map" style={{height: "100vh", width: "100vw"}} />
        </div>
    );
}

//import {useSearchParams} from "react-router-dom";
import {useState, useEffect, useRef} from "react";
import {MapContainer, TileLayer, Popup, Marker} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import useCountries from "./contexts/useCountries";
import {CountriesContext} from "./contexts/CountriesContext";

//import styles from "./Map.module.css";

export default function MapTest() {
    //const [searchParams] = useSearchParams();
    //const navigate = useNavigate();
    const [mapPosition, setMapPosition] = useState([50.8477, 4.3572]);
    //const map = useMap();

    const {countries} = useCountries(CountriesContext);
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const [selectedCity, setSelectedCity] = useState({});

    useEffect(() => {
        countries.map(function (city) {
            console.log("city", city);
            console.log("city.city", city.city);
            /* if (city.city === "Brussels") {
                setMapPosition([city.latitude, city.longitude]);
                console.log("mapPosition", mapPosition);
            } else if (city.city === "Paris") {
                setMapPosition([city.latitude, city.longitude]);
            } else if (city.city === "Amsterdam") {
                setMapPosition([city.latitude, city.longitude]);
            } else if (city.city === "Geneva") {
                setMapPosition([city.latitude, city.longitude]);
            } else if (city.city === "Chamonix") {
                setMapPosition([city.latitude, city.longitude]);
            }
        
            setSelectedCity(city); */
            console.log("city", city);
            console.log("city.latitude,city.longitude", city.latitude, city.longitude);
            console.log("city.latitude,city.longitude", city.latitude, city.longitude);
            // console.log("city.latitude, city.longitude", city.latitude, city.longitude);
            //shows error below
            console.log("selectedCity.mapPosition", selectedCity.mapPosition);
            //Initialize map once
            mapRef.current = L.map("map").setView(city.latitude, city.longitude);
            console.log("mapRef.current", mapRef.current);
            setSelectedCity(city);

            console.log("mapRef.current", mapRef.current);

            // Add tiles
            /*    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                maxZoom: 19,
            }).addTo(mapRef.current); */
            // Add marker
            /*   markerRef.current = L.marker(selectedCity.mapPosition.latitude, selectedCity.mapPosition.longitude)
            .addTo(mapRef.current)
            .bindPopup(selectedCity.city)
            .openPopup(); */
            return () => mapRef.current.remove();
        });
    }, [countries, selectedCity, mapPosition]);

    const handleSelectChange = (e) => {
        const city = countries.find((c) => c.city === e.target.value);
        if (city) setSelectedCity(city);
        console.log("City in handleChange,city", selectedCity.mapPosition, city);
        // Move marker

        markerRef.current.setLatLng(selectedCity.latitude, selectedCity.longitude);

        // Animate map to city
        mapRef.current.flyTo(selectedCity.latitude, selectedCity.longitude, {
            duration: 1.2,
        });

        // Update popup
        markerRef.current.bindPopup(selectedCity.city).openPopup();
    };
    //let mapLat = ("position.latitude");
    // let mapLng = searchParams.get("position.longitude");
    //brussels: 50.8477° N, 4.3572° E
    //paris:48.8575° N, 2.3514° E
    //geneva:46.2044° N, 6.1432° E
    //Chamonix:45.9237° N, 6.8694° E
    // Amsterdam:52.3676° N, 4.9041° E
    //Zurich 47.3769° N, 8.5417° E
    //Bangalore 12.9629° N, 77.5775° E

    return (
        <div style={{padding: "20px"}}>
            <h2>Select a City</h2>

            {/* Dropdown */}
            <select
                value={selectedCity.city}
                onChange={handleSelectChange}
                style={{padding: "8px", marginBottom: "10px"}}
            >
                {countries.map((city) => (
                    <option key={city.city} value={city.city}>
                        {city.city}
                    </option>
                ))}
            </select>

            {/* Map container */}
            <div
                id="map"
                style={{
                    height: "100vh",
                    width: "100vw",
                    border: "1px solid gray",
                }}
            ></div>

            <p>
                Current City: <strong>{selectedCity.city}</strong>
            </p>
        </div>
    );
}

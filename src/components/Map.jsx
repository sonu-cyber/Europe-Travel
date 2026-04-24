import {useSearchParams, useNavigate, Link} from "react-router-dom";
import {useState, useEffect} from "react";
//import {useNavigate} from "react-router-dom";
import {MapContainer, TileLayer, Popup, Marker, useMap, useMapEvents} from "react-leaflet";
import useCountries from "./contexts/useCountries";
import {CountriesContext} from "./contexts/CountriesContext";
import useGeolocation from "../hooks/useGeolocation";
import styles from "./Map.module.css";

export default function Map() {
    const [searchParams] = useSearchParams();
    const [mapPosition, setMapPosition] = useState([50.8477, 4.3572]);
    const mapLat = searchParams.get("lat");
    console.log("mapLat", mapLat);
    const mapLng = searchParams.get("lng");
    const {loading: loadingPosition, position: geolocationPosition, getPositions} = useGeolocation();
    const {countries} = useCountries(CountriesContext);
    const lat = Number(mapLat);
    const lng = Number(mapLng);

    const MAPBOX_TOKEN = "YOUR_MAPBOX_TOKEN";

    async function reverseGeocode(lat, lng) {
        const res = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}`
        );

        const data = await res.json();
        return data.features?.[0];
    }

    function GetPosition(lat, lng) {
        if (!lat || lng) return;

        setMapPosition((prev) => {
            if (!prev) return {lat, lng};
            if (prev[0] === lat && prev[1] === lng) {
                return prev; //no state update or re-render
            }
            return [lat, lng];
        });
    }
    if (lat || lng) {
        GetPosition(lat, lng);
    }

    useEffect(() => {
        function GetGeoPosition(mapPosition) {
            if (geolocationPosition) {
                mapPosition = geolocationPosition ? [geolocationPosition.lat, geolocationPosition.lng] : null;
            }
            setMapPosition(mapPosition);
        }
        GetGeoPosition();
    }, [geolocationPosition]);

    /*  function () {
            const map = useMap();
            if (!mapPosition) return;
            map.flyTo(mapPosition, 10);
        }, */

    function GetGeoPosition() {
        const map = useMap();
        if (!mapPosition) return;
        map.flyTo(mapPosition, 10);
    }

    return (
        <div className={styles.mapContainer}>
            {!geolocationPosition && (
                <button className={styles.btn} onClick={() => getGeoPosition()}>
                    {loadingPosition ? "Loading..." : "Use your position"}
                </button>
            )}
            <Link to="/app">Go to All cities visited!</Link>

            <MapContainer className={styles.map} center={mapPosition} zoom={6} scrollWheelZoom={true}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {countries.map((city) => (
                    <Marker position={[mapLat, mapLng]} key={city.id}>
                        <Popup onClick={() => GetLocation()}>
                            The city of {city.emoji} {city.city},in the country {city.country} with position:
                            {mapLat},{mapLng}
                            <br />
                        </Popup>
                    </Marker>
                ))}
                <ChangeCenter position={[mapLat, mapLng]} />
                <GetLocation mapLat={lat} mapLng={lng} />
                {/* <MapClickHandler lat={lat} lng={lng} setAddress={setAddress} /> */}
            </MapContainer>
        </div>
    );
}
function ChangeCenter({position}) {
    const map = useMap();
    map.setView(position);
    map.flyTo(position, 5);
    return null;
}
function GetLocation() {
    const navigate = useNavigate();
    useGeolocation();

    useMapEvents({
        click: (e) => {
            console.log("current position of marker, when clicked,e is:", e);
            navigate(`/map?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
        },
    });
}

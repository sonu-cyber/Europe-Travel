import {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import {MapContainer, TileLayer, Popup, Marker, useMap, useMapEvents} from "react-leaflet";
import {useSearchParams, useNavigate} from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import useGeolocation from "../hooks/useGeolocation";
import {Icon} from "leaflet";
import useCountries from "./contexts/useCountries";
import {CountriesContext} from "./contexts/CountriesContext";
import styles from "./Map.module.css";

export default function Map() {
    const [searchParams] = useSearchParams();
    // const navigate = useNavigate();
    const {countries} = useCountries(CountriesContext);
    const lat = searchParams.get("lat");
    //console.log("mapLat", mapLat);
    const lng = searchParams.get("lng");

    const [mapPosition, setMapPosition] = useState([lat, lng]);
    console.log("lat,lng from searchParams:", lat, lng);
    const mapZoom = 6;
    const customIcon = new Icon({
        iconUrl: "/src/assets/Paris/marker-icon.png",

        iconSize: [55, 55],
        iconAnchor: [19, 38], // Point of the icon which will correspond to marker's location
        popupAnchor: [0, -38], // Point from which the popup should open relative to the iconAnchor
    });
    useEffect(
        function () {
            if (lat && lng) setMapPosition([lat, lng]);
        },
        [lat, lng]
    );

    return (
        <div className={styles.mapContainer}>
            <Link className={styles.linkApp} to="/nav">
                Go to Welcome Page!
            </Link>
            <MapContainer
                className={styles.map}
                center={mapPosition}
                zoom={mapZoom}
                scrollWheelZoom={true}
                dragging={true}
                doubleClickZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {countries.map((city) => (
                    <Marker position={[city.latitude, city.longitude]} icon={customIcon} key={city.id}>
                        <Popup onClick={() => GetLocation()}>
                            The city of {city.city} in the country, {city.country},with latitude:{city.latitude} &
                            longitude:
                            {city.longitude}, with emoji {city.emoji}
                            <br />
                        </Popup>
                    </Marker>
                ))}
                ;
                <ChangeCenter position={[lat, lng]} />
                {console.log("position in ChangeCenter, position", lat, lng)}
                <GetLocation lat={lat} lng={lng} />
                {console.log("position in GetLocation, lat,lng", lat, lng)}
                {/*  <MapClickHandler lat={lat} lng={lng} />
                {console.log("position in MapClickHandler, lat,lng", lat, lng)} */}
            </MapContainer>
        </div>
    );
    function ChangeCenter({position}) {
        console.log("In ChangeCenter");
        const map = useMap();
        map.setView(position);
        map.flyTo(position, 5, {
            animate: true,
            duration: 2,
        });
        console.log("position in ChangeCenter", position);
        return null;
    }
    function GetLocation() {
        console.log("In GetLocation");
        const navigate = useNavigate();

        useGeolocation();

        const mapL = useMapEvents({
            click: (e) => {
                console.log("Current position of marker, when clicked,e is:", e);

                navigate(`/map?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
                let lat = e.latlng.lat;
                let lng = e.latlng.lng;
                alert(`You clicked on a place with latitude:${lat}, longitude:${lng}`);
            },
            mouseover() {
                mapL.getContainer().style.cursor = "grabbing";
            },
            mouseout() {
                mapL.getContainer().style.cursor = "";
            },
        });
        return null;
    }
}

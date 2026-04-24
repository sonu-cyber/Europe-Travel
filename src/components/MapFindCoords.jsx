import {useSearchParams, useNavigate, Link} from "react-router-dom";
import {useState, useEffect} from "react";
//import {useNavigate} from "react-router-dom";
import {MapContainer, TileLayer, Popup, Marker, useMap, useMapEvents} from "react-leaflet";
import "leaflet-control-geocoder";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {Icon} from "leaflet";
//import useCountries from "./contexts/useCountries";
//import {CountriesContext} from "./contexts/CountriesContext";
import useGeolocation from "../hooks/useGeolocation";
import styles from "./Map.module.css";

function MapFindCoords() {
    const [searchParams] = useSearchParams();
    const [mapPosition, setMapPosition] = useState([50.1109, 8.6821]);
    const mapLat = searchParams.get("lat");
    console.log("mapLat", mapLat);
    const mapLng = searchParams.get("lng");
    console.log("mapLat,mapLng:", mapLat, mapLng);
    const {loading: loadingPosition, position: geolocationPosition, getPosition} = useGeolocation();

    const mapZoom = 3;
    const lat = Number(mapLat);
    const lng = Number(mapLng);
    console.log("lat,lng", lat, lng);
    /*Customize the marker */
    const customIcon = new Icon({
        iconUrl: "/src/assets/Paris/marker-icon.png",
        iconSize: [55, 55],
        iconAnchor: [19, 38], // Point of the icon which will correspond to marker's location
        popupAnchor: [0, -38], // Point from which the popup should open relative to the iconAnchor
    });
    /* const MAPBOX_TOKEN = "pk.eyJ1IjoiZ293cmktciIsImEiOiJjbWoyZm1oMGwwMmhjM2ZzOHo2MWNnZG41In0.2OOCT5WTJj3Os0dUTo0Z7w"; */

    async function reverseGeocode() {
        console.log("lat,lng in reverseGeocode calling fn", lat, lng, getPosition);

        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=12`,
                {headers: {"User-Agent": "europe-travel/1.0(gayathriraghuram@live.com)", mode: "no-cors"}}
            );

            const dataFromMap = await res.json();
            console.log("data from reverseGeocode:", dataFromMap);

            console.log("In reverseGeocode,lat,lng", lat, lng);
            return dataFromMap;
        } catch (err) {
            console.error("ReverseGeocode failed to get lat,lng", err);
        }
    }

    useEffect(() => {
        console.log("useEffect ran in FIRST ONE!!");
        console.log("lat,lng in useEffect hook,FIRST ONE:", lat, lng);

        async function getReverseGeocode() {
            try {
                console.log("lat,lng before calling it:", lat, lng);
                const dataPlace = await reverseGeocode();
                console.log("RUNNING reverseGeocode");
                console.log("dataPlace in reverseGeocode!!", dataPlace);
                console.log("useEffect ran after returning from reverseGeocode!!");

                // let city = "Frankfurt";
                // let country = "Germany";
                console.log("city after calling reverseGeocode:", dataPlace?.address?.village);
                console.log("country after calling reverseGeocode:", dataPlace?.address?.country);
            } catch (err) {
                console.error("Error in running reverseGeocode", err);
            }
        }
        getReverseGeocode();
    });

    function MapClickHandler() {
        useMapEvents({
            click: async (e) => {
                const lat = e.latlng.lat;
                const lng = e.latlng.lng;
                console.log("Current position of marker, when clicked in MapClickHandler,e is:", e);
                console.log("lat,lng inside MapClickHandler:", lat, lng);

                // No API key required for this client-side endpoint
            },
        });

        return;
    }

    function GetPosition(lat, lng) {
        if (!lat || lng) return;

        setMapPosition((prev) => {
            if (!prev) return {lat, lng};
            if (prev[0] === lat && prev[1] === lng) {
                console.log("lat & lng in GetPosition comp");
                return prev; //no state update or re-render
            }
            return [lat, lng];
        });
    }
    if (lat || lng) {
        GetPosition(lat, lng);
    }

    useEffect(() => {
        console.log("In second useEffect for GetGeoPosition fn:", lat, lng);
        function GetGeoPosition(mapPosition) {
            if (geolocationPosition) {
                mapPosition = geolocationPosition ? [geolocationPosition.lat, geolocationPosition.lng] : null;
            }
            if (mapPosition == [0, 0]) {
                setMapPosition([50.1109, 8.6821]);
            }
            setMapPosition(mapPosition);
        }
        GetGeoPosition();
    }, [geolocationPosition, lat, lng]);

    return (
        <div className={styles.mapContainer}>
            {!geolocationPosition && (
                <button className={styles.btn}>{loadingPosition ? "Loading..." : "Use your position"}</button>
            )}
            <button className={styles.btn}>
                Click anywhere on the map and click on the marker to get the coordinates in that position !!
            </button>
            <Link className={styles.linkApp} to="/app">
                Go to all cities!
            </Link>
            <Link className={styles.linkApp} to="/nav">
                Go to the Welcome Page!
            </Link>
            <MapContainer
                className={styles.map}
                center={mapPosition}
                scrollWheelZoom={true}
                zoom={mapZoom}
                dragging={true}
                doubleClickZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    //url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker icon={customIcon} position={[lat, lng]}>
                    {/* <Popup onClick={() => GetLocation()}> */}
                    <Popup onClick={() => GetLocation()}>
                        The city of ? in the country ? with position: latitude:{lat},longitude:{lng}
                        <br />
                    </Popup>
                </Marker>
                )
                <ChangeCenter position={[lat, lng]} />
                {console.log("position in ChangeCenter, position", lat, lng)}
                <GetLocation mapLat={lat} mapLng={lng} />
                {console.log("position in GetLocation, lat,lng", lat, lng)}
                <MapClickHandler lat={lat} lng={lng} />
                {console.log("position in MapClickHandler, lat,lng", lat, lng)}
                {/* <Aside /> */}
            </MapContainer>
        </div>
    );
    function ChangeCenter({position}) {
        console.log("In ChangeCenter");
        const map = useMap();
        console.log("position in ChangeCenter", position);
        map.setView(position);
        map.flyTo(position, 5, {
            animate: true,
            duration: 2,
        });
        return null;
    }
    function GetLocation() {
        console.log("In GetLocation");
        const navigate = useNavigate();
        useGeolocation();

        const mapL = useMapEvents({
            click: (e) => {
                console.log("Current position of marker, when clicked,e is:", e);
                alert(`You clicked on a place with latitude:${lat}, longitude:${lng}`);
                navigate(`/mapFC?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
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

export default MapFindCoords;

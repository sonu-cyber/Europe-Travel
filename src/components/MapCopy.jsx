import {useSearchParams, useNavigate, Link} from "react-router-dom";
import {useState, useEffect} from "react";
//import {useNavigate} from "react-router-dom";
import {MapContainer, TileLayer, Popup, Marker, useMap, useMapEvents} from "react-leaflet";
import "leaflet-control-geocoder";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {Icon} from "leaflet";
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
    const [address, setAddress] = useState("");
    console.log("lat,lng", lat, lng);

    const customIcon = new Icon({
        iconUrl: "/src/assets/Paris/react-leaflet-marker.png",
        //iconUrl: "icon_33997.svg",
        iconSize: [55, 55],
        iconAnchor: [19, 38], // Point of the icon which will correspond to marker's location
        popupAnchor: [0, -38], // Point from which the popup should open relative to the iconAnchor
    });
    /* const MAPBOX_TOKEN = "pk.eyJ1IjoiZ293cmktciIsImEiOiJjbWoyZm1oMGwwMmhjM2ZzOHo2MWNnZG41In0.2OOCT5WTJj3Os0dUTo0Z7w"; */

    async function reverseGeocode() {
        console.log("lat,lng in reverseGeocode calling fn", lat, lng, getPositions);
        /*  const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}`); */
        //const url = `https://api-bdc.net/data/reverse-geocode-client`;
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=50.65&lon=8.78}&zoom=6`,
                {headers: {"User-Agent": "europe-travel/1.0(gayathriraghuram@live.com)", mode: "no-cors"}}
            );

            const data = await res.json();
            console.log("data from reverseGeocode:", data);
            //return data.features?.[0];
            console.log("In reverseGeocode,lat,lng", lat, lng);
            return data;
        } catch (err) {
            console.error("ReverseGeocode failed to get lat,lng", err);
        }
    }

    useEffect(() => {
        console.log("useEffect ran in FIRST ONE!!");
        //if (!geolocationPosition || !mapRef.current || !markerRef.current) return;

        // const {lat, lng} = geolocationPosition;
        console.log("lat,lng in useEffect hook,FIRST ONE:", lat, lng);

        async function getReverseGeocode() {
            try {
                console.log("lat,lng before calling it:", lat, lng);
                //const place = await reverseGeocode(lat, lng, address);
                const dataPlace = await reverseGeocode();
                console.log("RUNNING reverseGeocode");
                console.log("dataPlace in reverseGeocode!!", dataPlace);
                console.log("useEffect ran after returning from reverseGeocode!!");

                let city = "Frankfurt";
                let country = "Germany";
                console.log("city after calling reverseGeocode:", city);
                console.log("country after calling reverseGeocode:", country);
            } catch (err) {
                console.error("Error in running reverseGeocode", err);
            }
        }
        getReverseGeocode();
    });

    // 1. Define a sub-component for map interactions

    function MapClickHandler() {
        useMapEvents({
            click: async (e) => {
                const lat = e.latlng.lat;
                const lng = e.latlng.lng;
                console.log("lat,lng inside MapClickHandler:", lat, lng);

                // No API key required for this client-side endpoint
                console.log("lat,lng inside try catch in MapClickHandler:", lat, lng);
            },
        });
        setAddress(address);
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
            setMapPosition(mapPosition);
        }
        GetGeoPosition();
    }, [geolocationPosition, lat, lng]);

    return (
        <div className={styles.map}>
            {!geolocationPosition && (
                <button className={styles.btn}>{loadingPosition ? "Loading..." : "Use your position"}</button>
            )}
            <Link className={styles.linkApp} to="/app">
                Go to all cities!
            </Link>

            <MapContainer className={styles.mapContainer} center={mapPosition} zoom={6} scrollWheelZoom={true}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    //url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {countries.map((city) => (
                    <Marker icon={customIcon} position={[lat, lng]} key={city.id}>
                        {/* <Popup onClick={() => GetLocation()}> */}
                        <Popup onClick={() => GetLocation()}>
                            The city of {city?.city} in the country {city.country} with position: {lat},{lng},with
                            {city.id}
                            <br />
                        </Popup>
                    </Marker>
                ))}
                {/*  <ChangeCenter position={[lat, lng]} />
                {console.log("position in ChangeCenter, position", lat, lng)} */}
                {/*  <GetLocation mapLat={lat} mapLng={lng} />
                {console.log("position in GetLocation, lat,lng", lat, lng)}
                <MapClickHandler lat={lat} lng={lng} setAddress={setAddress} />
                {console.log("position in MapClickHandler, lat,lng", lat, lng)} */}
            </MapContainer>
        </div>
    );

    function ChangeCenter({position}) {
        console.log("In ChangeCenter");
        const map = useMap();
        console.log("position in ChangeCenter", position);
        map.setView(position);
        map.flyTo(position, 5);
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
                navigate(`/map?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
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

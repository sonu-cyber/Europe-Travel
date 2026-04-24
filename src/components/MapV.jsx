//import {useSearchParams} from "react-router-dom";
import {useState, useEffect} from "react";
import {MapContainer, TileLayer, Popup, Marker} from "react-leaflet";
import useCountries from "./contexts/useCountries";
import {CountriesContext} from "./contexts/CountriesContext";
import styles from "./Map.module.css";

export default function Map() {
    //const [searchParams] = useSearchParams();
    //const navigate = useNavigate();
    const [mapPosition] = useState([50.8477, 4.3572]);

    const {countries} = useCountries(CountriesContext);
    useEffect(() => {
        countries.map((city) => {
            if (city.city === "Brussels") {
                city.mapPosition = city.position;
            } else if (city.city === "Paris") {
                city.mapPosition = city.position;
            } else if (city.city === "Amsterdam") {
                city.mapPosition = city.position;
            } else if (city.city === "Geneva") {
                city.mapPosition = city.position;
            } else if (city.city === "Chamonix") {
                city.mapPosition = city.position;
            }

            console.log("city.mapPosition, city.position", city.mapPosition, city.position);
            return;
        });
    }, [countries]);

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
        <div className={styles.mapContainer}>
            <button className={styles.btn} onClick={(mapPosition) => mapPosition}>
                Change Position to:{mapPosition}
            </button>

            <MapContainer className={styles.map} center={mapPosition} zoom={6} scrollWheelZoom={true}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {countries.map((city) => (
                    <Marker position={mapPosition} key={city.id}>
                        <Popup>
                            The city of {city.emoji} {city.city},in the country {city.country} ,{mapPosition}
                            <br />
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
            {/* <ChangeCenter position={mapPosition} /> */}
        </div>
    );
}
/* function ChangeCenter({position}) {
    const map = useMap();
    map.setView(position);
    console.log("mapPosition", position);
    return null;
} */

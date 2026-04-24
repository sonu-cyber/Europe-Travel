import {useEffect} from "react";
import {Link} from "react-router-dom";
import {CountriesContext} from "./contexts/CountriesContext";
import useCountries from "./contexts/useCountries";
import Map from "ol/Map.js";
import View from "ol/View.js";
import TileLayer from "ol/layer/Tile.js";
import OSM from "ol/source/OSM.js";
import {fromLonLat} from "ol/proj";
/* import Feature from "ol/Feature.js";
import Point from "ol/geom/Point.js";
import VectorLayer from "ol/layer/Vector.js";
import VectorSource from "ol/source/Vector.js";
import {Style, Icon} from "ol/style.js";
import Overlay from "ol/Overlay"; */
import "ol/ol.css";
import PopupMessage from "../components/PopUpMessage";
//import styles from "./MapOpenLayers.module.css";

export default function MapOpenLayers() {
    // const mapRef = useRef(null);
    //const mapObj = useRef(null);

    // const [SelectedCountry, setSelectedCountry] = useState(null);
    useEffect(() => {
        //let latitude = 17.44;
        //let longitude = 4.14;

        new Map({
            target: "ol-map",
            //target: mapRef.current,
            layers: [
                new TileLayer({
                    source: new OSM(),
                }),
            ],
            view: new View({
                center: fromLonLat([50.8477, 4.3572]), // convert coordinates
                zoom: 6,
            }),
        });
    }, []);

    const {countries} = useCountries(CountriesContext);

    if (!countries.length) return <PopupMessage message="Add your first city by clicking on a city on the map" />;
    function HandleCountries(country) {
        console.log("You clicked on the city with coordinates:", country);
        // console.log("e value:", eValue);
        console.log("The lat & long are:", country.latitude, country.longitude);
        /*  mapObj.current.getView().animate({
            center: fromLonLat([country.lon, country.lat]),
            zoom: 12,
        }); */

        // setSelectedCountry(country[0]);
    }
    //brussels: 50.8477° N, 4.3572° E
    //paris:48.8575° N, 2.3514° E
    //geneva:46.2044° N, 6.1432° E
    //Chamonix:45.9237° N, 6.8694° E
    // Amsterdam:52.3676° N, 4.9041° E
    //Zurich 47.3769° N, 8.5417° E
    //Bangalore 12.9629° N, 77.5775° E

    return (
        <div id="ol-map" style={{width: "100vw", height: "100vh"}}>
            {/* <div style={{display: "flex", gap: "20px"}}> */}
            <ul>
                {countries.map((country, index) => (
                    <li
                        key={index}
                        style={{
                            display: "flex",
                            gap: "20px",
                            padding: "20px,30px",
                            listStyleType: "none",
                            color: "red",
                            fontSize: "18px",
                        }}
                        onClick={() => HandleCountries(country)}
                    >
                        <HandleCountries country={country} />
                        <p>{country.city}</p>
                        <p>{country.latitude}</p>
                        <p>{country.longitude}</p>
                    </li>
                ))}
                <p>
                    <Link to="/app">Go to countries visited</Link>
                </p>
            </ul>
        </div>
    );
}

import {Link, useNavigate} from "react-router-dom";
import styles from "./Switzerland.module.css";

export default function Switzerland() {
    const navigate = useNavigate();

    return (
        <div className={styles.switz}>
            <h1>Switzerland</h1>
            <h3>Geneva</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250904_091040535_Geneva.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250904_090910554_Geneva.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250904_090858071_Geneva.jpg" />
            </div>
            <h3>Chamonix</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_180227132.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_120535724.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_134250402.jpg" />
                <img className={styles.img} src=" \public\assets\Chamonix\PXL_20250903_114558816.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_085944519.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_104015856.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_115821517.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_115024805.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250901_143002269.jpg" />

                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_110415865.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_120531605.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250901_151555167.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_103336600.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_105303239.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_114708355.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_134359442.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_134606201.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_134714174.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_085944519.MP.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_112510473.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_120042267.jpg" />
            </div>
            <h3>Geneva to Chamonix:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250902_102212869.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250904_073607643.jpg" />
            </div>
            <section className={styles.section}>
                The bus ride from Geneva airport to Chamonix is a great experience. Pick up a snack from the airport and
                enjoy the ride.It is roughly one and half hour's drive to Chamonix from Geneva. Chamonix is about 63
                miles from Geneva. It costs around 16 euros.
            </section>
            <h3>Chamonix, the beautiful valley town:</h3>
            <section className={styles.section}>
                If you want to see the Alps, you must visit the very beautiful town of Chamonix. It is a picturesque
                valley between the Alps on the France side of the Alps. There are plenty of things to do here in summer,
                from hiking, trekking and visiting the glacier,featuring an ice cave (Grotte de Glace), Mer de Glace &
                Montenvers Railway. This historic railway will take you to the glacier.
            </section>
            <h3>Montenvers Railway and Mer de Glace:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Chamonix\montenvers_train_to_ice_cave.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_120006794.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_135323044_merdeglace.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_125019786_merdeglace.jpg" />
                <img
                    className={styles.img}
                    src="\public\assets\Chamonix\public\assets\Chamonix\PXL_20250903_110418786_montenvers_train.jpg"
                />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_135529203_merdeglace.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_125654152_merdeglace.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250904_082233290_merdeglace.jpg" />
                <img className={styles.img} src="\public\assets\Chamonix\PXL_20250903_112510473.jpg" />
            </div>
            <section className={styles.section}>
                The rail ride to the ice cave Mer de Glace is an out-of-the-world-experience. It takes you from the
                valley town of Chamonix to the ice cave. We first travel up a 1913 meters in the Montenvers rail and
                then take a cable car to go down 430 steps to see the ice cave. Ice Cave(Grotte de Glace): Can be
                reached by a gondola/cable car and a walk down several hundred steps, rewritten yearly.{" "}
                <p>
                    The Montenvers Mer de Glace Train is a historic, electric cogwheel railway in Chamonix, France, that
                    climbs to 1,913 meters in 20 minutes to showcase the Mer de Glace glacier. Operating year-round, the
                    train departs from Chamonix center, taking visitors to a panoramic viewpoint, the Ice Cave, and the
                    Glaciorium, making it a major Alpine attraction.
                </p>
            </section>
            <h3>Restaurant / Dining:</h3>
            <section className={styles.section}>
                From 2016/2017 winter, the new restaurant "Le Panoramique Mer de Glace - Bistrot avec vue" reopened to
                visitors of the Montenvers, Mer de Glace. Le Panoramique is located at 1,200 above sea level. To reach
                the restaurant, take the funicular railway from Chamonix to Montenvers, a journey of about 20 minutes,
                with an altitude gain of 1000m.
            </section>
            <h3>Dining in Chamonix::</h3>
            <section className={styles.section}>
                If you are wondering about the food , here is a Youtube video to try the local cuisine. There are many
                cafes and restaurants in the town of Chamonix.
                <br />
                <Link className={styles.linkChamonix} to="https://www.youtube.com/watch?v=dJPg3qfy3wE">
                    Best things to eat in Chamonix.
                </Link>
                <Link className={styles.linkChamonix} to="https://www.youtube.com/watch?v=WRj1cKqNzFI">
                    {" "}
                    Another link to places to eat. &nbsp;
                </Link>
            </section>
            <br />
            <button onClick={() => navigate("/map?city=Geneva&lat=46.2044&lng=6.1432")}>Go to Geneva on Map</button>
            <br />
            <button onClick={() => navigate("/map?city=Chamonix&lat=45.9237&lng=6.8694")}>Go to Chamonix on Map</button>
            <br />
            <Link className={styles.linkTrip} to="https://www.myswitzerland.com/en-in/">
                Plan your itinerary to Geneva
            </Link>
            <br />
            <Link
                className={styles.linkChamonix}
                to="https://en.chamonix.com/chamonix- mont-blanc-valley/the-village-resorts/chamonix-mont-blanc"
            >
                Plan your itinerary to visit Chamonix
            </Link>
            <br />
            <Link className={styles.linkApp} to="/app">
                Go to the List of countries visited
            </Link>
            <br />
            <Link className={styles.linkTransport} to="/transportation">
                Go to see links to Transportation.
            </Link>
        </div>
    );
}

import {Link, useNavigate} from "react-router-dom";
import styles from "./Netherlands.module.css";

export default function Netherlands() {
    const navigate = useNavigate();

    return (
        <div className={styles.netherlands}>
            <h1>Netherlands</h1>
            <h3>Amsterdam</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Amsterdam\Amsterdam_Centraal_station.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_141901764.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_142532172.MP.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_143011641.MP.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_143239127.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_143522687.MP.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_145219923.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_145239351.MP.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_145431965.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_173542179.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_173707877.jpg" />
                <img className={styles.img} src="\public\assets\Amsterdam\PXL_20250831_173939832.jpg" />
            </div>

            <section className={styles.section}>
                The capital of Netherlands is the lovely city of Amsterdam.It has many canals, as many as 165 canals.
                These canals run over 100km. There are 1500 bridges crossing them. There are a lot of things to do in
                Amsterdam.
            </section>
            <section className={styles.section}>
                The 17th-century Canal Belt is a designated UNESCO World Heritage Site, showcasing the Dutch Golden Age.
            </section>
            <section className={styles.section}>
                Originally built for water management, defense (moats), and trade, they now define the city's charm.The
                city is built on marshy land, supported by wooden poles, with canals and islands creating its unique
                layout.
            </section>
            <section className={styles.section}>
                They originated in the 17th century when Amsterdam was looking for a way to transport food and other
                goods to the city center as quickly and efficiently as possible, while simultaneously controlling the
                water and keeping potential enemy armies at bay. A short cruise in the canals is definitely recommended.
                It is an unique way to experience the city of Amsterdam, while sitting in a boat.
            </section>
            <section className={styles.section}>
                To check out the food ,
                <Link className={styles.linkNetherlands} to="https://www.youtube.com/watch?v=ivtM-mcacyU">
                    here is a website link to a youtube video.
                </Link>
            </section>
            <section className={styles.section}>
                To visit Amsterdam, you can check out this website. It has all the details about where you can get your
                tickets for buses, trains,trams and taxis. It is a complete travel guide. you can also check out many
                you-tube videos , posted by travelers.
            </section>
            <Link
                className={styles.linkNetherlands}
                to="https://www.dutchamsterdam.nl/915-amsterdam-public-transport-tickets"
            >
                Plan your itinerary to Amsterdam.
            </Link>

            <br />
            <button onClick={() => navigate("/map?city=Amsterdam&lat=52.3676&lng=4.9041")}>
                Go to Amsterdam on Map
            </button>
            <br />
            <Link className={styles.linkApp} to="/app">
                Go to the List of countries visited
            </Link>
            <br />
            <Link className={styles.linkTransport} to="/transportation">
                Go to the Transportation links Page.
            </Link>
        </div>
    );
}

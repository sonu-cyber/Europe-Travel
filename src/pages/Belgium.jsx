import {Link, useNavigate} from "react-router-dom";
import styles from "./Belgium.module.css";

export default function Belgium() {
    const navigate = useNavigate();

    return (
        <div className={styles.belgium}>
            <h1>Belgium</h1>
            <h3>Brussels</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\assets\Brussels\PXL_20250829_162924888.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250829_164532160.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250829_165012964.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250829_165111942.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250831_140305438.MP.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250901_141530110.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250901_143002269.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250901_151555167.MP.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250901_151555167.MP.jpg" />
                <img className={styles.img} src="\assets\Brussels\PXL_20250830_120427618.jpg" />
            </div>
            <br />
            <h3>Brussels, the city:</h3>
            <section className={styles.section}>
                The capital of Belgium is the wonderful city of Brussels.It is not only the capital of Belgium but also
                the capital of Europe, as the European Union is established here. There are many places to visit in this
                city.There are many hotels close to the palaces and museums. They might not be very close to the
                airport, but this is a great way to be able to see the palaces which are less than a mile away from your
                hotel. The center city area, called the Grand Place is a great location to visit. There are many
                chocolate shops, souvenir shops, cafe's to look at and shop.The European Union, Royal Museums of Fine
                Arts of Belgium,Mont des Arts (Mount of the Arts) are some places to definitely visit. &nbsp;
                <Link className={styles.linkBelgium} to="https://www.youtube.com/watch?v=P3RO1JbL02U">
                    Here is a Youtube link to a video for best places to visit in Brussels.
                </Link>
            </section>
            <h3>Museum/Palaces:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\assets\Brussels\PXL_20250831_140305438.MP.jpg" />
            </div>
            <section className={styles.section}>
                It is always good to at least plan some places to visit on your list. If you are not able to cover all
                the museums it is ok. Prioritize your list and visit those places. Also, I suggest you spend a good
                quantity of time at the place you visit and see all that is there to see. Check out all the popular
                places and pick the ones that you like and are interested in.
            </section>
            <h3>Hotels:</h3>
            <section className={styles.section}>
                Finding a hotel in a place near to the places you visit is a very good idea, so you don't have to travel
                too far to see these places. Some hotels are situated right next to a subway station.
            </section>
            <h3>Local Trains/ Subway:</h3>
            <div className={styles.images}>
                <img
                    className={styles.img}
                    src="\assets\Brussels\brussels-metro-train-stopped-platform-600w-2555657773.webp"
                />
            </div>
            <section className={styles.section}>
                If you have purchased the tickets for the local trains, then you can check out the nearest museum and
                spend time there.
            </section>
            <h3>Food:</h3>
            <section className={styles.section}>
                You can always pick up some food from a food truck, if you are hungry. You can visit the many cafe's or
                restaurants later in the evening and try out the delicious food. Or you can pick up some groceries at a
                Carrefour supermarket and cook yourself some food and watch a movie in your hotel room.&nbsp;
                <Link className={styles.linkBelgium} to="https://www.youtube.com/watch?v=nA_gYxQiVk0">
                    Click here to find out more!
                </Link>
                <br />
                <section className={styles.section}>
                    Here is another link to a Youtube video regarding food etc. &nbsp;
                    <Link className={styles.linkBelgium} to="https://www.youtube.com/watch?v=pUAsC0F19IM">
                        Another link to Belgium food.
                    </Link>
                </section>
                <br />
                <Link className={styles.linkTrip} to="https://www.visit.brussels/en/visitors/plan-your-trip">
                    Check this website to plan your trip.
                </Link>
                <br />
            </section>
            <br />

            <button
                className={styles.btn}
                onClick={() => navigate("/map?city=Brussels&lat=50.8477&lng=4.3572&zoom=12")}
            >
                Go to Brussels on Map
            </button>
            <br />
            <Link className={styles.linkBelgium} to="https://anywhereweroam.com/things-to-do-in-brussels/">
                Plan your itinerary to Belgium!!
            </Link>
            <br />
            <Link className={styles.linkApp} to="/app">
                Go to the List of countries visited
            </Link>
            <br />
            <Link className={styles.linkTransport} to="/transportation">
                Go to the Transportation links Page.
            </Link>
            <br />
        </div>
    );
}

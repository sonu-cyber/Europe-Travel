import {Link, useNavigate} from "react-router-dom";
import styles from "./France.module.css";

export default function France() {
    const navigate = useNavigate();

    return (
        <div className={styles.france}>
            <h1>France</h1>
            <h3>Paris</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Paris\PXL_20250904_171938113.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_082501749.MP.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_090412502.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_091953444.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092820101_Paris_museum.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250906_111843119.jpg" />
            </div>
            <h3>Paris, the city:</h3>
            <section className={styles.section}>
                The capital of France is the city of Paris. It is always good to at least have some places to visit on
                the top of your list. If you are not able to cover all the museums and palaces it is ok.
            </section>
            <h3>TGV Trains:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Paris\PXL_20250904_130211443_TGV.jpg" />
                <img className={styles.img} src="\public\assets\Paris\TGV_Trains.jfif" />
            </div>
            <section className={styles.section}>
                You can take the TGV to Paris from Brussels. It is a very unique experience traveling in a high speed
                train.The TGV has very comfortable seating. One warning!! Don't take your bulky suitcases on the train.
                It is better to take some lighter luggage or leave it at the train station's luggage storage! The train
                has food coach available & you can enjoy the view from the train while you have your breakfast or lunch.{" "}
            </section>
            <h3>Local Trains:</h3>
            <div className={styles.images}>
                {" "}
                <img className={styles.img} src="\public\assets\Paris\Trains1_Paris.jfif" />
            </div>

            <section className={styles.section}>
                After reaching Paris , in the train station, Gare' Du Nord, you can purchase local train tickets for a
                day and travel n the local subway to the place that you want to visit. It is always good to at least
                have some places to visit on your list. Just be ready to walk a lot,to the museums, palaces and in the
                subway stations. There are escalators going up in the subway stations. There are a lot of steps to climb
                and people prefer to do that. If you would rather not walk a lot, then you are better off taking a taxi.
            </section>
            <h3>Places to visit:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="/public/assets/Paris/PXL_20250904_171658166.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_090412502.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250906_094241585.jpg" />
            </div>
            <section className={styles.section}>
                You can spend a lot of time at the Eiffel tower. You can grab a crepe or sandwich at the food trucks and
                watch the tower, the garden. Most of the time people stay and take photos and selfies. There are lots of
                places to sit ,like benches and also the steps. You can spend an hour or two just looking at the view of
                the Eiffel tower and the garden surrounding it.It is a beautiful view.
            </section>
            <h3>Museums:</h3>
            <div className={styles.images}>
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_090415666.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_091706903.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_094821497.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250831_101645054.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_091953444.jpg" />
                <img className={styles.img} src="\public\assets\ PXL_20250905_092006423.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092006423.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092010899_Paris_museum.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092033459_Paris_museum.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092248745_Paris_museum.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_092820101_Paris_museum.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_093305095.jpg" />
                <img className={styles.img} src="\public\assets\Paris\PXL_20250905_093426554.MP_Paris_museum.jpg" />
            </div>

            <section className={styles.section}></section>
            <h3>Food/Dining:</h3>
            <section className={styles.section}>
                There are many cafe's, food trucks near the museums, you can try. There are a variety of bakeries with a
                wide variety of pastries and here is a youtube video of the foods you can try in Paris.
                <Link className={styles.linkTrip} to="https://www.youtube.com/watch?v=4OW2nRtVZPU">
                    {" "}
                    &nbsp; Check out this link.
                </Link>
            </section>
            <Link className={styles.linkTrip} to="https://www.thrillophilia.com/2-days-in-paris">
                {" "}
                &nbsp; Check this website to plan your trip.
            </Link>
            <br />
            <button onClick={() => navigate("/map?city=Paris&lat=48.875&lng=2.3514")}>Go to Paris on Map</button>
            <br />
            <Link className={styles.linkFrance} to="https://www.visit-france.org/">
                Plan your itinerary for France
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

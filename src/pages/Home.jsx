import {Link} from "react-router-dom";
import styles from "./Home.module.css";
import {useNavigate} from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
    return (
        <div className={styles.home}>
            <h1>Home</h1>
            <h3>Countries visited:</h3>
            <section className={styles.section}>
                This is a blog of some European countries we visited.We visited 4 countries in 10 days.
            </section>
            <br />
            <h3>Trip Planning:</h3>
            <section className={styles.section}>
                Planning the trip ahead of time and deciding where to go and how to get there is a good idea. This will
                make your trip very smooth and comfortable and you can relax and enjoy the journey and the experience.
            </section>
            <br />
            <h3>Transportation:</h3>
            <section className={styles.section}>
                You can use a variety of transportation available, like high speed trains like TGV to travel from one
                European country to another. You can use local subways,trams, buses, cruises and taxis to travel within
                the cities.
                <Link className={styles.linkTransport} to="transportation">
                    Click here for more on Transportation !!
                </Link>
            </section>
            <br />
            <h3>Museums, Palaces etc:</h3>
            <section className={styles.section}>
                You can try to have a diverse kind of experience, where you see a couple of the popular museums, a
                couple of palaces and a cruise for a 2 day visit. It depends on how many days you stay at each place you
                visit.
            </section>
            <br />
            <h3>Travel:</h3>
            <section className={styles.section}>
                While you are traveling, there is a lot of walking to do. You can try & eat a variety of local foods,
                have a reasonably comfortable place to sleep and have a great time.
            </section>
            <br />
            <h3>Restaurants/Dining:</h3>
            <section className={styles.section}>
                There are always small cafes, food trucks outside popular museums and castles selling the Belgian Waffle
                in Brussels, Crepes and Waffles,Stroopwafel and Frites in Amsterdam, if you want to grab a bite.
            </section>
            <h3>Groceries:</h3>
            <section className={styles.section}>
                You can also shop in the local grocery stores like Carrefour, in Brussels for noodles, packaged foods,
                fresh Cous Cous salads,yoghurt, cheeze, bread , vegetables and fruits and other food items.
            </section>
            <br />
            <h3>Hotel:</h3>
            <section className={styles.section}>
                Stay in comfortable hotels with kitchen in the rooms , so you can cook / make your own food, if
                necessary and have a good night's rest. It is a good idea. If you are visiting museums, palaces etc and
                have children, you can make your own sandwiches in the hotel and carry them with you. You can also cook
                your own dinner in the hotel rooms with a kitchen, after you return from the visits and relax.I
                definitely recommend it if you have small children.
            </section>
            <h3>Shopping:</h3>
            <section className={styles.section}>
                There are many souvenir shops in all the cities above, near the palaces, museums etc. There are special
                shops selling only chocolates in Brussels, Amsterdam and Switzerland. There are also shops selling
                perfumes in Paris and other cities too.
            </section>
            <section className={styles.section}>
                <h3>Final Thoughts:</h3>
                Visiting Europe was a unique experience. The culture is unique and it retains the balance of the
                old/historic world and the modern world. It is nice to see that people still seem to have time to sit
                and have a cup of tea or coffee with snacks, even in big cities like Brussels, Amsterdam etc.This
                website will be updated when we visit more countries in Europe!!
            </section>
            <br />
            <Link to="/nav" className={styles.linkHome}>
                Go to the Welcome page!
            </Link>
            <br />
            <Link to="/about" className={styles.linkWelcome}>
                Go to About Page!
            </Link>
            <br />
            <div className={styles.country} onClick={() => navigate("/country")}>
                Go to Countries!:
            </div>
            <br />
            <div className={styles.city} onClick={() => navigate("/city")}>
                Go to Cities!:
            </div>
        </div>
    );
}

import {Link} from "react-router-dom";
import styles from "./AppLayout.module.css";

export default function AppLayout({isLoading}) {
    if (isLoading) {
        console.log("All is ok for loading!!");
    }

    return (
        <div className={styles.app}>
            <h1>Countries Visited</h1>

            <section className={styles.section}>
                <Link className={styles.link} to="belgium">
                    Belgium
                </Link>
                <Link className={styles.link} to="france">
                    France
                </Link>
                <Link className={styles.link} to="switzerland">
                    Switzerland
                </Link>
                <Link className={styles.link} to="netherlands">
                    Netherlands
                </Link>
            </section>
            <br />
            <section className={styles.section}>
                These are the 4 countries we visited in Europe. You can visit each country page by clicking on the
                country names. There is information with links about planning your trip, plan your itinerary, places to
                visit, using the transportation, places to eat and hotels to book.
            </section>
            <Link className={styles.nav} to="/nav">
                Go to the Welcome Page!!
            </Link>
        </div>
    );
}

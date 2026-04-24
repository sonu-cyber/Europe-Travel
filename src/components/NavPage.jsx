import {Link} from "react-router-dom";
import styles from "./NavPage.module.css";

export default function NavPage() {
    return (
        <div className={styles.nav}>
            <h1>Welcome to Europe Blog</h1>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/country">Countries</Link>
            <Link to="/city">Cities</Link>
            <Link to="/transportation">Transportation</Link>
            <Link to="/map?mapcity=Brussels&lat=50.8477&lng=4.3572&zoom=12">Go to Map</Link>
            <Link to="/mapFC">Find the Coordinates of a place</Link>

            <br />
            <section className={styles.section1}>
                This page has a link to all the other pages. Click on the links above to read more....
                <Link to="/app">Countries Visited</Link>
            </section>
        </div>
    );
}

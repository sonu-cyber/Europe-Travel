import {Link} from "react-router-dom";
import styles from "./About.module.css";

export default function About() {
    return (
        <div className={styles.about}>
            <h1>About</h1>
            <h3>This is a blog about our trip to Europe. </h3>
            <section className={styles.section}>
                This trip covered 4 cities that we visited in Europe, this summer.We visited some of the most iconic
                cities & towns in Europe.
            </section>
            <h3>What is it about?:</h3>
            <section className={styles.section}>
                This blog is mostly about the cities Brussels, Amsterdam, Chamonix and Paris{" "}
            </section>
            <h3>Links and Information:</h3>
            <section className={styles.section}>
                This blog has the links and information regarding logistics,places to visit and how to plan your
                itinerary for travel within Europe.
            </section>
            <h3>Navigating the website:</h3>
            <section className={styles.section}>
                The Welcome Page has links to all of the website, including maps. The Countries Visited link has the
                link to all the 4 countries/cities we visited.
            </section>
            <h3>Tech Stack Used:</h3>
            <section className={styles.section}>
                I have used React 19 with Vite,react-leaflet to show maps. React hooks, React Router and Context API
                have also been implemented. I have used CSS Modules for implementing CSS.
            </section>
            <br />
            <Link to="/" className={styles.linkHome}>
                Go to Home Page!
            </Link>
            <br />
            <Link to="/nav" className={styles.linkWelcome}>
                Go to the Welcome page!
            </Link>
            <br />
            <Link to="/contact" className={styles.linkContact}>
                Go to Contacts!
            </Link>
            <br />
            <Link to="/transportation" className={styles.linkTransport}>
                Go to Transportation!
            </Link>
        </div>
    );
}

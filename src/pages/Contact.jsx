import {Link} from "react-router-dom";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <div className={styles.contact}>
            <h1>Contact</h1>
            <h3>
                <Link
                    className={styles.linkContact}
                    to="https://www.linkedin.com/in/gayathriraghuram/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Contact me: Go to my LinkedIn Page.
                </Link>
                <br />
                <Link
                    className={styles.linkContact}
                    to="https://github.com/sonu-cyber"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Go to my Github page
                </Link>
                <br />
                <Link
                    className={styles.linkContact}
                    to="https://vite-portfolio-react.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Go to view my Netlify project using React
                </Link>
                <br />
                <Link
                    className={styles.linkContact}
                    to="https://portfolio-gayathri.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Go to view my Netlify project using Vue
                </Link>
                <br />
                <Link
                    className={styles.linkContact}
                    to="https://next-portfolio-gayathri.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Go to view my Next Project!!
                </Link>
                <br />
                <a
                    className={styles.linkContact}
                    href="mailto:gayathriraghuram1@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Send me an Email!:gayathriraghuram1@gmail.com
                </a>
                <br />
                <p className={styles.linkContact}>Phone:(617)-216-5830</p>
            </h3>
        </div>
    );
}

import {Link} from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <div className={styles.header}>
            <div className={styles.headerA}>
                <p className={styles.headerA}>Europe Travel</p>
            </div>
            <div className={styles.headerB}>
                <div className={styles.head1}>
                    <Link className={styles.h1} to={"/"}>
                        Home
                    </Link>
                    <br />
                    <Link className={styles.h2} to={"/about"}>
                        About
                    </Link>
                    <br />
                    <Link className={styles.h3} to={"/country"}>
                        Countries
                    </Link>
                    <br />
                    <Link className={styles.h4} to={"/transportation"}>
                        Transportation
                    </Link>
                </div>
                <div className={styles.head2}>
                    <Link className={styles.h6} to={"/city"}>
                        Cities
                    </Link>
                    <br />
                    <Link className={styles.h6} to={"/nav"}>
                        Welcome Page
                    </Link>
                    <br />
                    <Link className={styles.h7} to="/app">
                        Countries Visited
                    </Link>
                    <br />

                    <Link className={styles.h8} to="/contact">
                        Contact
                    </Link>
                </div>
            </div>
        </div>
    );
}

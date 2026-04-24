import {Link} from "react-router-dom";
import styles from "./footer.module.css";

export default function Footer() {
    return (
        <div className={styles.footer}>
            <div className={styles.footerA}>
                <div className={styles.foot1}>
                    <Link className={styles.f1} to={"/"}>
                        Home
                    </Link>
                    <br />
                    <Link className={styles.f2} to={"/about"}>
                        About
                    </Link>
                    <br />
                    <Link className={styles.f3} to={"/country"}>
                        Countries
                    </Link>
                    <br />
                    <Link className={styles.f4} to={"/transportation"}>
                        Transportation
                    </Link>
                </div>
                <div className={styles.foot2}>
                    <Link className={styles.f5} to={"/city"}>
                        Cities
                    </Link>
                    <br />
                    <Link className={styles.f6} to={"/nav"}>
                        Welcome Page
                    </Link>
                    <br />
                    <Link className={styles.f7} to="/app">
                        Countries Visited
                    </Link>
                    <br />
                    <Link className={styles.f8} to="/contact">
                        Contact
                    </Link>
                    {/*   <Link className={styles.f1} to={"/mapFC?lat=45.9237&lng=6.8694"}>
                    Map
                </Link> */}
                </div>
            </div>
            <div className={styles.footerB}>
                <Link className={styles.footerB} to="/">
                    Contact: gayathriraghuram1@gmail.com
                </Link>
                @2026 Europe Travel Website. All rights reserved.
            </div>
        </div>
    );
}

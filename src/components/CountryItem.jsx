import {Link} from "react-router-dom";
import styles from "./CountryItem.module.css";

export default function CountryItem({country}) {
    return (
        <div className={styles.countryItem}>
            <div>
                <h1>Country:{country.country}</h1>
                <p className={styles.eachCountry}>
                    <p className={styles.emoji}>
                        <span className={styles.span}>Emoji: </span>
                        {country.emoji}
                    </p>
                    <p className={styles.city}>
                        <span className={styles.span}>Capital City: </span>
                        {country.city}
                    </p>
                    <p className={styles.cityVisited}>
                        <span className={styles.span}>City Visited: </span>
                        {country.cityVisited}
                    </p>
                    <p className={styles.rivers}>
                        <span className={styles.span}>Rivers: </span>
                        {country.rivers.toString()}
                    </p>
                    <p className={styles.museums}>
                        <span className={styles.span}>Palaces: </span>
                        {country.museums.toString()}
                    </p>
                    <p className={styles.palaces}>
                        <span className={styles.span}>Palaces: </span>
                        {country.palaces.toString()}
                    </p>
                    <p className={styles.tgvTrains}>
                        <span className={styles.span}>TGV Trains: </span>
                        {country.TGVTrains.toString()}
                    </p>

                    <p className={styles.shopping}>
                        <span className={styles.span}>Shopping: </span>
                        {country.shopping.toString()}
                    </p>
                    <p className={styles.restaurantsList}>
                        <span className={styles.span}>Restaurants List: </span>
                        {country.food.restaurantsList.toString()}
                    </p>
                    <p className={styles.cafesList}>
                        <span className={styles.span}>Cafes List: </span>
                        {country.food.cafesList.toString()}
                    </p>
                    <p className={styles.foodTrucks}>
                        <span className={styles.span}>Food Trucks: </span>
                        {country.food.foodTrucks.toString()}
                    </p>
                    <p className={styles.perfumeStores}>
                        <span className={styles.span}>Perfume Stores: </span>
                        {country.perfumeStores.toString()}
                    </p>
                    <p className={styles.impSites}>
                        <span className={styles.span}>Imp Sites: </span>
                        {country.impSites.toString()}
                    </p>
                </p>
            </div>
        </div>
    );
}

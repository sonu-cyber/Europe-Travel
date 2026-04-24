import styles from "./City.module.css";
import {Link, useNavigate} from "react-router-dom";
import PopUpMessage from "./PopUpMessage";
import useCountries from "./contexts/useCountries";

export default function City() {
    const {countries, isLoading} = useCountries();
    const navigate = useNavigate();
    if (isLoading) {
        console.log("All ok for loading!!");
    }
    if (!countries.length) {
        return <PopUpMessage message="Enter your city name" />;
    }
    function handleCity(city) {
        console.log("You clicked on the city ", city);

        navigate("/app");
    }
    return (
        <div className={styles.cities}>
            <h1>Cities Visited</h1>
            <p className={styles.para}>
                There are many places you can visit in each city. Here is a list of some of the most important places to
                visit. You can prioritize your list depending on what interests you.
            </p>
            <p className={styles.para}>
                You can plan ahead and choose what you want to see. There are cafe's near many museums and food trucks
                are also parked near the museums.{" "}
            </p>
            <p className={styles.para}>
                It is a good idea to make a couple of sandwiches and buy some drinks to take along with you, so you can
                also have a leisurely lunch. There are many benches around the museums or palaces in the parks.
            </p>
            <p className={styles.para}>
                There are plenty of shops selling milkshakes, frozen drinks that you can buy, especially in Paris. This
                is especially a great way to enjoy during summer or hot weather.
            </p>
            <p className={styles.para}>
                Wear comfortable clothes and shoes or sandals. You will need to walk a lot and use steps in subways, to
                the museums or palaces.
            </p>
            <ul>
                {countries.map((city) => (
                    <li key={city.id} onClick={() => handleCity(city.capitalCity)}>
                        <h1>{city.city}</h1>
                        <p className={styles.eachCity}>
                            <p className={styles.country}>
                                <span className={styles.span}>Country:</span>
                                {city.country}
                            </p>
                            <p className={styles.museums}>
                                <span className={styles.span}>Museums:</span>
                                {city.museums.toString()}
                            </p>
                            <p className={styles.palaces}>
                                <span className={styles.span}>Palaces:</span>
                                {city.palaces.toString()}
                            </p>
                            <p className={styles.shopping}>
                                <span className={styles.span}>Shopping:</span>
                                {city.shopping.toString()}
                            </p>
                            <p className={styles.restaurantsList}>
                                <span className={styles.span}>Restaurants List:</span>
                                {city.food.restaurantsList.toString()}
                            </p>
                            <p className={styles.cafesList}>
                                <span className={styles.span}>Cafes List:</span>
                                {city.food.cafesList.toString()}
                            </p>
                            <p className={styles.foodTrucks}>
                                <span className={styles.span}>Food Trucks:</span>
                                {city.food.foodTrucks.toString()}
                            </p>
                            <p className={styles.tgvTrains}>
                                <span className={styles.span}>TGV Trains:</span>
                                {city.TGVTrains.toString()}
                            </p>
                            <p className={styles.localTrains}>
                                <span className={styles.span}>Local Trains:</span>
                                {city.localTrains.toString()}
                            </p>
                            <p className={styles.perfumeStores}>
                                <span className={styles.span}>Perfume Stores:</span>
                                {city.perfumeStores.toString()}
                            </p>
                            <p className={styles.impSites}>
                                <span className={styles.span}>Imp Sites:</span>
                                {city.impSites.toString()}
                            </p>
                        </p>
                    </li>
                ))}
            </ul>
            <br />
            <Link className={styles.linkHome} to="/">
                Go to the Home Page!
            </Link>
            <br />
            <Link className={styles.linkWelcome} to="/nav">
                Go to the Welcome page!
            </Link>
        </div>
    );
}

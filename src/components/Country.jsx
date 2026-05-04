import styles from "./Country.module.css";
import {Link, useNavigate} from "react-router-dom";
import {CountriesContext} from "./contexts/CountriesContext";
import useCountries from "./contexts/useCountries";
import CountryItem from "./CountryItem";
import PopUpMessage from "./PopUpMessage";

export default function Country() {
    const navigate = useNavigate();
    const {countries} = useCountries(CountriesContext);
    if (!countries.length) return <PopUpMessage message="Please click on Countries Visited to look at a country!" />;

    function handleCountry(countryName) {
        console.log("You clicked on a country:", countryName);
        navigate("/app");
    }
    return (
        <div className={styles.countries}>
            <h1>Countries </h1>
            <p className={styles.para}>
                The list of countries we visited and the museums, palaces etc are listed here.{" "}
            </p>
            <p className={styles.para}>
                Don't miss out on using the TGV trains. These are most enjoyable to travel between countries in Europe.
                There is food and drink available on the train or you can pick up some at the train stations. This is a
                fun way of seeing the countryside while you travel between countries.{" "}
            </p>
            <p className={styles.para}>
                Use the local trains to go from your hotel to a museum or palace or each place of visit to another. A
                website link is provided for each country, where you can plan your itinerary.This is in the countries
                link. This has information about the four countries we visited and the museums and palaces to
                visit,restaurants to eat,shopping places,TGV train information, important sites etc.
            </p>

            <p className={styles.para}>
                There is a lot of walking to do and climbing steps, especially in the subways and while viewing the
                museums and palaces. Wearing comfortable clothes and shoes / sandals is recommended. You can check out
                any sport store or the Decathalon store in Paris, Brussels etc, if you need to purchase trekking shoes
                or sandals, light jackets, rain jackets, winter jackets, gloves, socks etc. It can be quite cool in the
                mountains even in summer and you can buy them in these stores, if you don't want to or don't remember to
                carry them.
            </p>

            <p className={styles.para}>
                There are many places to shop , if you want to buy souvenirs, the best of chocolates, perfumes or Tintin
                comics.
            </p>
            <ul>
                {countries.map((country) => (
                    <li key={country.id} onClick={() => handleCountry(country.country)}>
                        <CountryItem
                            className={styles.country}
                            country={country}
                            key={country.id}
                            onClick={() => <navigate to={country.country} />}
                        />
                    </li>
                ))}
            </ul>
            <br />
            <Link className={styles.linkHome} to="/">
                Go to Home Page!
            </Link>
            <br />
            <Link className={styles.linkNav} to="/nav">
                Go to the Welcome page!
            </Link>
        </div>
    );
}

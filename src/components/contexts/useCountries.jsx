import {useContext} from "react";
import {CountriesContext} from "./CountriesContext";
export default function useCountries() {
    const context = useContext(CountriesContext);
    if (context === undefined) throw new Error("Countries context was used outside the CountriesProvider");
    console.log("Country", context);
    return context;
}

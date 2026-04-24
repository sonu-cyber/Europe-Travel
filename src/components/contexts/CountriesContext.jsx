import {useState, useEffect, createContext} from "react";

const CountriesContext = createContext();
function CountriesProvider({children}) {
    const base_url = "http://localhost:8000";
    const [countries, setCountries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchCountries() {
            try {
                setIsLoading(true);
                const res = await fetch(`${base_url}/countries`);
                const data = await res.json();
                console.log("data", data);
                setCountries(data);
            } catch (error) {
                console.log("Error in getting the data from the json file", error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchCountries();
    }, []);
    return <CountriesContext.Provider value={{countries, isLoading}}>{children}</CountriesContext.Provider>;
}

export {CountriesProvider, CountriesContext};

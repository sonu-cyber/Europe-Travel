import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import Belgium from "./pages/Belgium";
import France from "./pages/France";
import Switzerland from "./pages/Switzerland";
import Netherlands from "./pages/Netherlands";
import NavPage from "./components/NavPage";
import City from "./components/City";
import Country from "./components/Country";
import CountryItem from "./components/CountryItem";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Transportation from "./pages/Transportation";
import Map1 from "./components/Map1";
import MapFindCoords from "./components/MapFindCoords";
import {CountriesProvider} from "./components/contexts/CountriesContext";
import "./App.css";

function App() {
    /*  const base_url = "http://localhost:8000";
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
    }, []); */
    return (
        <div className="app">
            <CountriesProvider>
                <BrowserRouter>
                    <Header />
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route path="about" element={<About />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="app" element={<AppLayout />} />
                        <Route path="app/belgium" element={<Belgium />} />
                        <Route path="app/france" element={<France />} />
                        <Route path="app/switzerland" element={<Switzerland />} />
                        <Route path="app/netherlands" element={<Netherlands />} />
                        <Route path="/*" element={<PageNotFound />} />
                        <Route path="nav" element={<NavPage />} />
                        <Route path="city" element={<City />} />
                        {/* <Route index element={<Navigate replace to="city" />} /> */}
                        <Route path="country" element={<Country />} />
                        <Route path="countryItem" element={<CountryItem />} />

                        <Route path="transportation" element={<Transportation />} />
                        <Route path="map" element={<Map1 />} />
                        <Route path="mapFC" element={<MapFindCoords />} />
                        <Route path="footer" element={<Footer />} />
                    </Routes>
                    <Footer />
                </BrowserRouter>
            </CountriesProvider>
        </div>
    );
}

export default App;

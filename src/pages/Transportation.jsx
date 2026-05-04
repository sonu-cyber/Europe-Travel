import {Link} from "react-router-dom";
import styles from "./Transportation.module.css";

export default function Transportation() {
    return (
        <div>
            <div className={styles.transportation}>
                <h1>Transportation</h1>
                <p className={styles.para}>
                    {" "}
                    Each country has its own logistics. But, common to all are the{" "}
                    <span className={styles.span}>subways,buses and trams.</span>
                </p>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Chamonix\montenvers_train_to_ice_cave.jpg" />
                    <img className={styles.img} src="\assets\Amsterdam\Amsterdam_Centraal_station.jpg" />
                    <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_145219923.jpg" />
                </div>
                <h3>TGV</h3>
                <div className="TGV">
                    <div className={styles.images}>
                        <img className={styles.img} src="/assets/Brussels/TGV_Trains.jfif" />
                        <img className={styles.img} src="/assets/Brussels/tgv_wp8518730.png" />
                    </div>
                    <p className={styles.para}>
                        A comfortable way to travel between countries in Europe To travel between countries, there are{" "}
                        <span className={styles.span}>TGV, high speed trains.</span> The tickets can be purchased
                        online. The trains speed upto 300 miles per hour. This is a very fun way of traveling through
                        Europe.
                    </p>
                </div>
                <div className="amsterdam">
                    <h2>Amsterdam</h2>
                    <div className={styles.images}>
                        <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_143239127.jpg" />
                        <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_141901764.jpg" />
                        <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_143522687.MP.jpg" />
                        <img
                            className={styles.img}
                            src="\assets\Amsterdam\wonderful-canals-streets-amsterdam-may-600w-2628700831.webp"
                        />
                        <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_145219923.jpg" />
                        <img className={styles.img} src="\assets\Amsterdam\PXL_20250831_173939832.jpg" />
                    </div>
                </div>
                <p className={styles.para}>
                    To buy tickets for transportation,
                    <Link className={styles.link1} to="https://www.amsterdam.info/public-transportation-chipcard/">
                        check out this link
                    </Link>
                </p>
                <h3>Bus/Tram </h3>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Amsterdam\istockphoto-520541708-612x612_tram.jpg" />
                    <img
                        className={styles.img}
                        src="  \assets\Amsterdam\amsterdam-netherlands-november-3-2024-600w-2659376283_bus.webp"
                    />
                </div>
                <p className={styles.para}>Buses: They have hop-on hop-off buses. </p>
                <h3>Taxi</h3>
                <img
                    className={styles.img}
                    src=" \assets\Amsterdam\taxi-sign-taxistad-amsterdam-netherlands-600w-2690999173_taxi.webp"
                />
                <p className={styles.para}>
                    <span className={styles.span}>Taxis:Taxis and Uber</span> are available. It is advisable to take
                    this to the airport, if you have luggage.Taxis have a flat fare.
                </p>
                <h3>Subway</h3>
                <img
                    className={styles.img}
                    src=" \assets\Amsterdam\commuters-stand-on-subway-platform-600w-2722183297_subway.webp"
                />
                <p className={styles.para}>
                    Another popular way of traveling around Amsterdam is to travel by{" "}
                    <span className={styles.span}>local Trains(Subway).Local trains</span> operate efficiently and it is
                    best advised to take this mode of transport. They are convenient and fast.
                </p>
                <Link
                    to="https://www.raileurope.com/en/destinations/stations/amsterdam-centraal"
                    className={styles.link1}
                >
                    A Link to Amsterdam Centraal station website!!
                </Link>
                <Link to="https://www.amsterdam.info/central-station/" className={styles.link2}>
                    Click here for another useful website link.
                </Link>
                <p className={styles.para}>
                    These links have all the information you need to choose your mode of transport and buy tickets.
                </p>
                <p className={styles.para}>
                    The station is the most central point of Amsterdam. As a heart of the historic old town. So there is
                    much going on around. Some of the most popular attractions within walking distance of Amsterdam
                    Central Station are:
                    <p>Anne Frank House</p>
                    <p>Rembrandts House</p>
                    <p>Royal Palace</p>
                    <p>The National Maritime museum</p>
                    <p>NEMO science museum Oude Kerk</p>
                </p>
                <h3>Boats or Cruises</h3>
                <div className={styles.images}>
                    <img className={styles.img} src=" \assets\Amsterdam\PXL_20250831_173707877.jpg" />
                </div>
                <p className={styles.para}>
                    Taking a <span className={styles.span}>cruise on the canals</span> is another fun way of seeing
                    Amsterdam. You can take a 1+ hour cruise or a longer cruise in the boat. You can see a lot places
                    and take pictures.It is a popular and convenient way to see Amsterdam and other cities which have
                    <span className={styles.span}> canals and cruises.</span>
                </p>
                <h3>Bicycles</h3>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Amsterdam\istockphoto-520541708-612x612_tram.jpg" />
                    <img
                        className={styles.img}
                        src="\assets\Amsterdam\amsterdam-netherlands-bicycles-600w-2604510753.webp"
                    />
                </div>
                <p className={styles.para}>
                    Another popular way of traveling around Amsterdam is to{" "}
                    <span className={styles.span}>rent bikes</span> for shorter distances or walk.You can rent bikes in
                    other parts of Europe, especially in smaller towns.
                </p>
                <h3>Brussels</h3>
                <p className={styles.para}>
                    Brussels has <span className={styles.span}>trains, buses and local trains</span> which operate
                    efficiently. Here also and it is best advised to take these modes of transport. They are convenient
                    and fast.
                </p>
                <Link to="https://www.brussels.be/public-transport" className={styles.link1}>
                    A Link to Brussels public transportation website!!
                </Link>
                <h3>Geneva/Chamonix</h3>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Chamonix\montenvers_train_to_ice_cave.jpg" />

                    <img className={styles.img} src="\assets\Chamonix\PXL_20250903_114536382.MP_cable_car.jpg" />
                    <img
                        className={styles.img}
                        src=" \assets\Chamonix\chamonix-mont-blanc-france-on-600w-1168825630_cablecar.webp"
                    />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250903_110418786_montenvers_train.jpg" />
                </div>
                <br />
                <p className={styles.para}>
                    You can get to Geneva, Switzerland from Brussels by{" "}
                    <span className={styles.span}>air, TGV train or by bus / car. </span> The shortest way is by flight.{" "}
                </p>
                <Link
                    to="https://www.rome2rio.com/s/Brussels/Geneva?r2r_campaign=TQ_TP_Transport&utm_source=google&utm_medium=cpc&utm_campaign=22299040530&gad_source=1&gad_campaignid=22299040530&gbraid=0AAAAADm27_b1WwE9LNxZIaIkfqU5Q93kM&gclid=CjwKCAiA7LzLBhAgEiwAjMWzCCgRuuiXfmualijs4cIhO83nGAQxQesePjPyGHVZejEUNTaAC6kllRoC1l0QAvD_BwE"
                    className={styles.link1}
                >
                    A link to the website for checking out transports to Geneva!
                </Link>
                <br />
                <Link className={styles.link1} to="https://www.tpg.ch/en">
                    Here is a link to a website for public transports in Geneva!
                </Link>
                <h3>Geneva Airport</h3>
                <div className={styles.images}>
                    <img
                        className={styles.img}
                        src="  \assets\Chamonix\geneva-swizerland-august-15-2018-600w-1163938420_bus_geneva_Chamonix.webp"
                    />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_092252467_bus.jpg" />
                </div>
                <p className={styles.para}>
                    Geneva has an airport with access to <span className={styles.span}>buses</span> just outside the
                    airport. You can buy a bus ticket online to the place you want to visit. A bus is available to board
                    just outside the airport to the place you want to go. You can check out the transportation website
                    for buses and buy a ticket online , before you land in Geneva.
                </p>
                <h3>Chamonix</h3>
                <div className={styles.images}>
                    <img className={styles.img} src="  \assets\Chamonix\PXL_20250902_102212869.jpg" />
                </div>
                <p className={styles.para}>
                    You can take a <span className={styles.span}>bus</span> from Geneva airport to Chamonix. The bus is
                    very comfortable and it take around an hour and half to get there. The route is very scenic and
                    breathtaking!
                </p>
                <p className={styles.para}>
                    It is one of the most scenic routes ever, as the <span className={styles.span}>bus</span> navigates
                    through roads of Switzerland and to the valley of Chamonix. You can see the many towns and fields as
                    you drive by.
                </p>
                <p className={styles.para}>
                    The <span className={styles.span}>local buses</span> in Chamonix can take you to the place you want
                    to go. The walk from the bus stop is not too bad. There are several hotels in the town of Chamonix
                    or you can stay in some hotels near
                    <span className={styles.span}>hiking/trekking </span>areas.
                </p>
                <p className={styles.para}>
                    It is a most wonderful experience to stay there and enjoy the beauty of the place, surrounded by the
                    Alps. The air is crisp and clear. The river flows from the mountains into the valley and you can
                    hear the river, even at night.{" "}
                </p>
                <h3>Hiking/Trekking/biking</h3>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_134606201.jpg" />
                </div>
                <p className={styles.para}>
                    In summer, there are many places near the hotels where you can{" "}
                    <span className={styles.span}>hike, bike </span>
                    for short distances or even long distances.There are plenty of opportunities to{" "}
                    <span className={styles.span}>trek</span> too. Just check with your hotel.
                </p>
                <h3>Places to visit:</h3>
                <h4>Aiguille du Midi Skywalk</h4>
                <h4>Ride the Montenvers train</h4>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Chamonix\montenvers_train_to_ice_cave.jpg" />
                </div>
                <h4>Explore Mer de Glace</h4>
                <div className={styles.images}>
                    <img className={styles.img} src="/assets/Chamonix/PXL_20250903_125654152_merdeglace.jpg" />
                </div>
                <h3>Staying in Chamonix</h3>
                <div className={styles.images}>
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_160316760.jpg" />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250903_063542099.jpg" />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_134714174.jpg" />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_180227132.jpg" />
                    <img className={styles.img} src="\assets\Chamonix\PXL_20250902_134714174.jpg" />
                </div>
                <Link className={styles.linkInfo} to="https://www.chamonix.net/english/leisure/sightseeing">
                    Go to Chamonix sightseeing website!!
                </Link>
                <h3>Paris</h3>
                <p className={styles.para}>
                    Most European cities in EUROPE have very similar transportation, even if they are in different
                    countries.. They have similar transport like{" "}
                    <span className={styles.span}>subway trains, trams, buses and taxis</span>. To travel between
                    countries , use the high speed train <span className={styles.span}>TGV</span>. It is a lot of fun.
                    To travel within a city, use the local subways, trams and buses. They are fast and convenient.You
                    only need a taxi from the airport if you carry a lot of luggage or bulky luggage.
                </p>
                <br />
                <h3>Luggage Storage</h3>
                <div className={styles.images}>
                    <img
                        className={styles.img}
                        src="\assets\Chamonix\geneva-switzerland-november-19-2015-600w-495030793.webp"
                    />
                    <img
                        className={styles.img}
                        src="\assets\Chamonix\geneva-swizerland-august-15-2018-600w-1163938420_bus_geneva_Chamonix.webp"
                    />
                </div>
                <p className={styles.para}>
                    Most of the airports have a luggage storage section, where you can store your large, bulky
                    luggage.You can carry some large backpacks or buy them at a sports store like Decathalon & only take
                    what you need for your local trips. The luggage storage is reasonable and you pay by the hour or per
                    day basis. They are located at most International airports.
                </p>
                <Link className={styles.linkWelcome} to="/nav">
                    Go to the Welcome Page!
                </Link>
                <br />
                <Link className={styles.linkHome} to="/">
                    Go to Home!
                </Link>
            </div>
        </div>
    );
}

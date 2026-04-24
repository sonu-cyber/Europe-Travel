import {useState} from "react";

export default function useGeoLocation(defaultPosition = null) {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [position, setPosition] = useState(defaultPosition);

    function getPositions() {
        setLoading(true);
        if (!navigator.useGeolocation) return setError("Your browser does not support Geolocation");
        navigator.geolocation.getCurrentPosition((pos) => {
            setPosition({
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
            });

            setLoading(false);
            console.log("latitude,longitude", position);
        });
        (error) => {
            setError(error);
            setLoading(false);
        };
    } //getPosition ends
    console.log("From useGeolocation: error:", error);
    console.log("From useGeolocation:loading:", loading);
    console.log("From useGeolocation:position:", position);

    return [loading, error, position, getPositions];
}

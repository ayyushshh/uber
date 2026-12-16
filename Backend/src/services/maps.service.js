import axios from "axios";

export const getAddressCordinate = async (address) => {
    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        if (response.data.status === 'OK') {
            const location = response.data.result[0].geometry.location;
            return {
                lat: location.lat,
                lng: location.lng
            }
        } else {
            throw new Error(`Unable to fetch the coordinates: ${response.data.status}`);
        }
    } catch (error) {
        console.log("Google Maps API error:", error.message);
        throw error;
    }
}
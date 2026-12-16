import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function InteractiveMap() {
    // Default coordinates (e.g., Bhopal / Center point)
    const position = [23.2599, 77.4126];

    return (
        <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={false}
            zoomControl={false}
            className="h-full w-full z-0"
        >
            {/* Dark modern map style matching Uber's theme */}
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            <Marker position={position} />
        </MapContainer>
    );
}

export default InteractiveMap;
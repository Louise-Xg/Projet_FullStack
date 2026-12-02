import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Earthquake } from "../types/Earthquake";

interface InteractiveMapProps {
  select_earthquake: Earthquake;
}

function InteractiveMap({ select_earthquake }: InteractiveMapProps) {
  const position: LatLngExpression = [
    //mandatory to have the Leaflet package type
    select_earthquake.latitude,
    select_earthquake.longitude,
  ];

  return (
    <MapContainer
      center={position}
      zoom={6} //controls the scale of the map, at 3 we are on the county scale for instance
      scrollWheelZoom={false} //controls the zoom with the mouse, if true the option mouse wheel can zoom or dezoom else disable
      style={{ height: "20rem", width: "100%" }} //see nothing if not write
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position}>
        <Popup>
          <p>{select_earthquake.location}</p>
          <p>Magnitude: {select_earthquake.magnitude}</p>
          <p>Depth: {select_earthquake.depth_km} km</p>
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default InteractiveMap;

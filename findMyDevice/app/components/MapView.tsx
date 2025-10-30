"use client";
import React from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import "./MapView.css";

interface Device {
  lat: number;
  lng: number;
  name: string;
  image?: string;
  lastSeen?: string;
  network?: string;
  battery?: number;
}

interface MapViewProps {
  device: Device | null;
}

const containerStyle = {
  width: "100%",
  height: "90vh",
  borderRadius: "16px",
};

const GoogleMapView: React.FC<MapViewProps> = ({ device }) => {
  if (!device)
    return <div className="no-device">No device selected</div>;

  const center = { lat: device.lat, lng: device.lng };

  return (
    <div className="map-container">
      <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default GoogleMapView;

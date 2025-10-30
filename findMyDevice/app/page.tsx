"use client";
import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DeviceCard from "./components/DeviceCard";
import MapView from "./components/MapView";
import "./layout.css"; 

export default function HomePage() {
  const [selectedDevice, setSelectedDevice] = useState(null);

  return (
    <div className="app-container">
      <Header />

      <main className="main-section">
        {/* Sidebar */}
        <Sidebar
          onSelectDevice={setSelectedDevice}
          selectedId={selectedDevice?.id || null}
        />

        {/* Middle and Right side */}
        <div className="content-section">
          <DeviceCard device={selectedDevice} />
          <MapView device={selectedDevice} />
        </div>
      </main>
    </div>
  );
}

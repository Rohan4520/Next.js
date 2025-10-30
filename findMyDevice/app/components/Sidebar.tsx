"use client";
import React from "react";
import { devices } from "../data/devices";
import { Smartphone, Users } from "lucide-react";
import "./Sidebar.css"; // Import CSS file

const Sidebar = ({ onSelectDevice, selectedId }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-content">
        {/* Navigation buttons */}
        <div className="nav-buttons">
          <button className="nav-btn">
            <Smartphone size={18} /> Devices
          </button>
          <button className="nav-btn">
            <Users size={18} /> People
          </button>
        </div>

        
        <h2 className="devices-title">My Devices</h2>
        <div className="device-list">
          {devices.map((device) => (
            <button
              key={device.id}
              onClick={() => onSelectDevice(device)}
              className={`device-item ${
                selectedId === device.id ? "active" : ""
              }`}
            >
              <span className="device-name">{device.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

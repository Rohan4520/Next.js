"use client";
import React, { useState } from "react";
import { Bell, Lock, RefreshCw } from "lucide-react";
import "./DeviceCard.css";

const DeviceDetails = ({ device }: any) => {
  if (!device)
    return (
      <div className="no-device">
        Select a device to view details
      </div>
    );

  const [showConfirm, setShowConfirm] = useState(false);


  const handleFactoryReset = () => {
    setShowConfirm(true);
  };

  const confirmReset = () => {
    setShowConfirm(false);
    alert(`✅ ${device.name} has been factory reset successfully!`);
  };

  const cancelReset = () => {
    setShowConfirm(false);
  };

  return (
    <div className="device-card">
      <div className="device-info">
        <div className="device-text">
          <h3 className="device-name">{device.name}</h3>
          <p className="device-lastseen">Last seen {device.lastSeen}</p>
        </div>
      </div>

      <div className="device-actions">
        <button
          className="action-btn blue"
          onClick={() => alert(" Playing sound...")}
        >
          <Bell size={16} /> Play sound
        </button>

        <button
          className="action-btn gray"
          onClick={() => alert(" Device secured!")}
        >
          <Lock size={16} /> Secure device
        </button>

        <button
          className="action-btn red"
          onClick={handleFactoryReset}
        >
          <RefreshCw size={16} /> Factory reset device
        </button>
        {showConfirm && (
          <div className="confirm-overlay">
            <div className="confirm-box">
              <h3 className="confirm-title">Confirm Factory Reset</h3>
              <p className="confirm-text">
                Are you sure you want to factory reset <b>{device.name}</b>?
              </p>

              <div className="confirm-actions">
                <button onClick={cancelReset} className="btn-cancel">
                  Cancel
                </button>
                <button onClick={confirmReset} className="btn-confirm">
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DeviceDetails;

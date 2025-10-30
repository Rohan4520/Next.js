"use client";
import React from "react";
import { Lock, User } from "lucide-react";
import "./Header.css"; 

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="title">
          Find <span className="subtitle">My Device</span>
        </h1>
      </div>

      <div className="header-right">
        <button className="btn-lock">
          <Lock size={16} />
          <span>Remote Lock</span>
        </button>

        <button className="btn-user">
          <User size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;

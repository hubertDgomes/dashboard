import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import SIdebar from "./SIdebar";

const RootLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <SIdebar />
        <div className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default RootLayout;
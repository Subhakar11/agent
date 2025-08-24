import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import UploadCSV from "./components/UploadCSV";
import Register from "./components/Register";

import './App.css'
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/upload" element={<UploadCSV />} />
    </Routes>
  );
}

export default App;

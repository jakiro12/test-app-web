
import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginScreenBancoppel from "./pages/Login";
import DashboardScreen from "./pages/Dashboard";
import PayScreen from "./pages/Pay";



function App() {
  

  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreenBancoppel />} />        
        <Route path="/home" element={<DashboardScreen />} />    
        <Route path="/pay" element={<PayScreen />} />    
      </Routes>
    </BrowserRouter>
  );
}

export default App;

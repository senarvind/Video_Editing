import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./page/LandingPage";
import ShootSamples from "./page/SamplesPage";
import EditSamples from "./page/EditService";
import OtherSamples from "./page/OtherService";
import SignIn from "./page/SignIn";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/shoot-samples" element={<ShootSamples />} />
        <Route path="/edit-samples" element={<EditSamples/>} />
        <Route path="/other-samples" element={<OtherSamples />} />
      </Routes>
    </Router>
  );
}

export default App;

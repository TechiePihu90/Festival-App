// src/App.jsx
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import Navbar from "./components/Navbar";
import HinduFestivals from "./pages/HinduFestival";
import BuddhismFestivals from "./pages/BuddhismFestival";
import IslamFestivals from "./pages/IslamFestival";
import SikhismFestivals from "./pages/SikhismFestival";
import ChristianFestivals from "./pages/ChristianFestival";
import StatusUpload from "./pages/StatusUpload.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/hindu-festivals" element={<HinduFestivals />} />
        <Route path="/budhism-festivals"element={<BuddhismFestivals/>}/>
        <Route path="/islam-festivals"element={<IslamFestivals/>}/>
        <Route path="/sikh-festivals" element={<SikhismFestivals />} />
        <Route path="/christian-festivals" element={<ChristianFestivals />} />
        <Route path="/upload-status" element={<StatusUpload />} />
        <Route path="/homepage" element={<HomePage/>}/>
        <Route path="/" element={<HomePage />} />

      </Routes>
    </>
  );
}

export default App;



import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CitizenRegistration from './pages/CitizenRegistration';
import DoctorLogin from './pages/DoctorLogin';
import EmergencyDashboard from './pages/EmergencyDashboard';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<CitizenRegistration />} />
        <Route path="/login" element={<DoctorLogin />} />
        <Route path="/dashboard/*" element={<EmergencyDashboard />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

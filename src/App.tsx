import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import OurTeam from './pages/OurTeam';
import Sustainability from './pages/Sustainability';
import Testimonials from './pages/Testimonials';
import Careers from './pages/Careers';
import LandscapeDesign from './pages/LandscapeDesign';
import GardenInstallation from './pages/GardenInstallation';
import Hardscaping from './pages/Hardscaping';
import LawnMaintenance from './pages/LawnMaintenance';
import IrrigationSystems from './pages/IrrigationSystems';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Sitemap from './pages/Sitemap';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ClientDashboard from './pages/ClientDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Company Routes */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/team" element={<OurTeam />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/careers" element={<Careers />} />
        
        {/* Services Routes */}
        <Route path="/services/design" element={<LandscapeDesign />} />
        <Route path="/services/garden" element={<GardenInstallation />} />
        <Route path="/services/hardscaping" element={<Hardscaping />} />
        <Route path="/services/lawn" element={<LawnMaintenance />} />
        <Route path="/services/irrigation" element={<IrrigationSystems />} />
        
        {/* Legal Routes */}
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ClientDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

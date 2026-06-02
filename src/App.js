import logo from './logo.svg';
import './App.css';
import './css/font.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './pages/NavComponent';
import Home from './pages/HomeComponent';
import Fotter from './pages/FooterComponent';
import Login from './pages/LoginComponent';
import Register from './pages/RegisterComponent';
import Panel from './pages/PanelComponnet';
import Privacy from './pages/PrivacyComponent';
import Invoice from './pages/InvoiceComponent';
import Us from './pages/UsComponent';
import Service from './pages/ServiceComponent';
import AboutUs from './pages/aboutusComponent';

function App() {
  return (
    <BrowserRouter>
      <Nav/>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/panel" element={<Panel />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contact" element={<Us />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/service/:id" element={<Service />} />

        <Route path="/invoice/:id" element={<Invoice />} />
      </Routes>
      <Fotter/>
    </BrowserRouter>

  );
}

export default App;

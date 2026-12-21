import React from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Servicios from './components/Servicios';
import Proyectos from './components/Proyectos';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import Testimonios from './components/Testimonios';
import Presupuesto from './components/Presupuesto';
import ProyectosToldos from './components/ProyectosToldos';
import CookieConsent from './components/Cookies';
import WhatsAppButton from './components/WhatsAppButton';

const App = () => {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <CookieConsent />
      <main id="contenido">
        <Banner />
        <Servicios />
        <Proyectos />
        <ProyectosToldos />
        <Testimonios />
        <Presupuesto />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
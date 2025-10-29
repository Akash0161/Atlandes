import React, { useState } from "react";
import "./HomePage.css";
import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";


import "bootstrap/dist/css/bootstrap.min.css";

// Client logos
import ud from '../assets/ud.png';
import ethos from '../assets/ethos.png';
import brahmos from '../assets/brahmos.png';
import flowserve from '../assets/flowserve.png';
import instrument from '../assets/instrumentation.png';
import mtar from '../assets/mtar.png';
import kel from '../assets/kel.png';

// Carousel images
import img1 from "../assets/precision/IMG_7787.png";
import img2 from "../assets/pump/Bush with Stellite Overlay.png";
import img3 from "../assets/pump/Split Wear Ring with Stellite Coating.png";


const clients = [
  { src: ud, alt: "ud" },
  { src: ethos, alt: "ethos" },
  { src: brahmos, alt: "brahmos" },
  { src: flowserve, alt: "flowserve" },
  { src: instrument, alt: "instrumentation" },
  { src: mtar, alt: "mtar" },
  { src: kel, alt: "kel" },
];

const Home = () => {
  const [index, setIndex] = useState(0);
  const handleSelect = (selectedIndex) => setIndex(selectedIndex);

  const location = useLocation();

useEffect(() => {
  if (location.hash) {
    const element = document.querySelector(location.hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}, [location]);


  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
  <Container fluid className="hero-container">
    <Row className="align-items-center">
      {/* 🧱 Text Column */}
      <Col xs={12} md={6} className="hero-content">
        <h1>Forgings & Precision Machining — made to your specification</h1>
        <p>
          We manufacture forged and precision-machined components for OEMs in
          India and worldwide — on time, to drawing, and to the highest quality
          standards.
        </p>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=info@atlandesind.com&su=Hello%20from...%20&body=Hi%20,%0A---%0AThanks!"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn"
        >
          Start your RFQ
        </a>
      </Col>

      
      <Col xs={12} md={6} className="hero-image">
  <Carousel activeIndex={index} onSelect={handleSelect}  interval={2500} controls={false} indicators={false}>
    <Carousel.Item>
      <img src={img1} alt="Precision Machining" className="hero-carousel-img" />
    </Carousel.Item>
    <Carousel.Item>
      <img src={img2} alt="Pump Component" className="hero-carousel-img" />
    </Carousel.Item>
    <Carousel.Item>
      <img src={img3} alt="Wear Ring Component" className="hero-carousel-img" />
    </Carousel.Item>
  </Carousel>
</Col>

          </Row>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            Atlandes Group of Industries is a group of multi service providing companies run by a team of
            highly skilled engineers with an experience of over 30 years in the field of industrial 
            manufacturing, forging, forged machined components, high precision machining and manufacturing
            of drilling equipment. We manufacture and supply to OEMs in both domestic and international markets.
          </p>
          <p>
            Maintaining an organizational culture, commitment and determination to achieve excellence in
            quality and complete customer satisfaction by delivering defect-free products & unmatched 
            services on time through continual improvement in all processes is the main priority at Atlandes
            Group of Industries.
          </p>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="clients-section">
        <h2>Our Clients</h2>
        <p>
          Trusted by top OEMs and industrial partners worldwide for quality, reliability, and performance.
        </p>

        <div className="clients-track-container">
          <div className="clients-track">
            {Array.from({ length: 2 }).map((_, i) =>
              clients.map((image) => (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="icon"
                  key={`${image.alt}-${i}`}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <Link to="/forgings" className="service-card link-card" style={{ textDecoration: "none" }}>
              <h3>Forgings</h3>
              <p style={{ color: "grey" }}>
                High-quality forged components manufactured to precision specifications.
              </p>
            </Link>
          </div>

          <div className="service-card">
            <Link to="/pumps" className="service-card link-card" style={{ textDecoration: "none" }}>
              <h3>Pumps & Valve Components</h3>
              <p style={{ color: "grey" }}>
                Engineered flow control components designed for reliability and performance.
              </p>
            </Link>
          </div>

          <div className="service-card">
            <Link to="/fabricated" className="service-card link-card" style={{ textDecoration: "none" }}>
              <h3>Fabricated Assemblies</h3>
              <p style={{ color: "grey" }}>
                Large welded fabrications built for strength, accuracy, and serviceability.
              </p>
            </Link>
          </div>

          <div className="service-card">
            <Link to="/precision" className="service-card link-card" style={{ textDecoration: "none" }}>
              <h3>Precision Machined Components</h3>
              <p style={{ color: "grey" }}>
                High-tolerance CNC-machined parts crafted for demanding industrial applications.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Machines Section */}
      <section id="machines" className="machines-section">
        <h2>Key Machines</h2>
        <p>Multiple machines in each category — headline capacities below.</p>

        <div className="machine-grid">
          <div className="machine-card">
            <h3>Multiple CNC Turning Centres</h3>
            <p className="capacity">Max capacity: Ø300 × 2000 mm</p>
          </div>

          <div className="machine-card">
            <h3>Multiple VMCs (4-axis & 3-axis)</h3>
            <p className="capacity">Max capacity: 600 × 450 × 500 mm</p>
          </div>

          <div className="machine-card">
            <h3>Multiple Conventional Lathes</h3>
            <p className="capacity">Max capacity: 16″ CH, ABC 3000 mm</p>
          </div>

          <div className="machine-card">
            <h3>Multiple DRO Machines</h3>
            <p className="capacity">Max capacity: 950 × 450 mm</p>
          </div>
        </div>
      </section>

      {/* Request a Quote */}
      <section id="quote" className="quote-section">
        <div className="quote-container">
          <h2>Request a Quote</h2>
          <div className="quote-content">
            <div className="contact-info">
              <p>📞 <a href="tel:+914227140107">+91 422 7140107</a></p>
              <p>📞 <a href="tel:+918056611428">+91 8056611428</a></p>
              <p>📧 <a href="mailto:info@atlandesind.com">info@atlandesind.com</a></p>
              <p>📍 79/83, Subha Ganesh Industrial Estate,<br />
                Sathy Road, Kuppepalayam, Coimbatore, Tamil Nadu – 641107, India
              </p>
            </div>

            <div className="map-container">
              <iframe
                title="Atlandes Group Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.770274306275!2d77.00990887502823!3d11.141619689038666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8579d7085b6a7%3A0x8d8f250a6df0662b!2sAtlandes%20Industries!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <a
                href="https://www.google.com/maps/place/Atlandes+Industries/@11.1416197,77.0099089,17z/"
                target="_blank"
                rel="noopener noreferrer"
                className="map-overlay"
                title="View on Google Maps"
              ></a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <p>© {new Date().getFullYear()} <span>Atlandes Group</span></p>
          </div>
          <div className="footer-right">
            <a href="tel:+914227140107" className="footer-link">+91 422 7140107</a>
            <span className="separator">|</span>
            <a href="tel:+918056611428" className="footer-link">+91 8056611428</a>
            <span className="separator">|</span>
            <a href="mailto:info@atlandesind.com" className="footer-link">info@atlandesind.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

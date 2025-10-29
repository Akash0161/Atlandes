import React from "react";
import "./Forgings.css";
import { FaIndustry, FaShieldAlt, FaBolt, FaWater, FaCogs } from "react-icons/fa";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

// Image imports
import img1 from "../assets/forging/WhatsApp Image 2025-09-20 at 1.44.46 PM.png";
import img2 from "../assets/forging/WhatsApp Image 2025-09-20 at 1.44.51 PM-2.png";
import img3 from "../assets/forging/WhatsApp Image 2025-09-20 at 1.44.51 PM-3.png";
import img4 from "../assets/forging/WhatsApp Image 2025-09-20 at 1.44.52 PM-2.png";
import img5 from "../assets/forging/WhatsApp Image 2025-09-20 at 1.44.52 PM.png";
import img6 from "../assets/forging/stainless-steel-forged-flanges.png";

const Forgings = () => {
  const galleryItems = [
    { img: img1 },
    { img: img2 },
    { img: img3 },
    { img: img4 },
    { img: img5 },
    { img: img6 },
  ];

  return (
    <>
      <div className="forgings-container">
        <Link to="/#services" className="back-link">← Back to Services</Link>

        <h1>Forgings</h1>
        <p className="subtitle">
          Closed-die forgings and forged-machined parts across alloys, stainless, carbon steels, NAB, and Titanium.
          Heat-treatment and NDT support available.
        </p>

        {/* Capabilities Section */}
        <div className="forgings-sections">
          <div className="forgings-card">
            <h3>Capabilities & Scope</h3>
            <ul>
              <li>Closed-die forgings and near-net shaping</li>
              <li>Forged-machined parts to drawing / specification</li>
              <li>Heat treatment: normalizing, Q&T, solution annealing</li>
              <li>NDT: MPI, UT, DPT as required</li>
              <li>Custom tooling / die development</li>
            </ul>
          </div>

          <div className="forgings-card">
            <h3>Materials</h3>
            <ul>
              <li>Carbon & Alloy Steels</li>
              <li>Stainless, Duplex & Super Duplex</li>
              <li>Nickel Aluminium Bronze (NAB), Monel</li>
              <li>Titanium (on request)</li>
            </ul>
          </div>
        </div>

        {/* Applications Section */}
        <section className="applications">
          <h2>Applications</h2>
          <p>Our forgings are trusted in demanding industries worldwide.</p>

          <div className="application-grid">
            <div className="app-card">
              <FaIndustry className="app-icon" />
              <h4>Heavy Machinery & Industrial</h4>
              <p>Built to perform in extreme operating conditions.</p>
            </div>

            <div className="app-card">
              <FaShieldAlt className="app-icon" />
              <h4>Defense & Security</h4>
              <p>Engineered for strength, reliability, and mission-critical performance.</p>
            </div>

            <div className="app-card">
              <FaBolt className="app-icon" />
              <h4>Energy & Power Generation</h4>
              <p>Durable forged solutions for high-integrity operations.</p>
            </div>

            <div className="app-card">
              <FaWater className="app-icon" />
              <h4>Marine & Offshore</h4>
              <p>Corrosion-resistant performance in harsh environments.</p>
            </div>

            <div className="app-card">
              <FaCogs className="app-icon" />
              <h4>General Engineering & OEMs</h4>
              <p>Tailored to meet diverse industrial requirements.</p>
            </div>
          </div>
        </section>

        {/* Gallery Section (Replaced Carousel with Cards) */}
        <section className="gallery-section">
          <h2>Gallery</h2>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <Card className="gallery-card" key={index}>
                <Card.Img variant="top" src={item.img} className="gallery-card-img" />
                
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Forgings;

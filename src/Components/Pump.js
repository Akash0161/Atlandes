import React from "react";
import "./Forgings.css";
import {
  FaCogs,
  FaTachometerAlt,
  FaWater,
  FaOilCan,
  FaTools,
} from "react-icons/fa";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

// Image imports
import img1 from "../assets/pump/Adapter.png";
import img2 from "../assets/pump/Bush with Stellite Overlay.png";
import img3 from "../assets/pump/Bush.png";
import img4 from "../assets/pump/Shaft.png";
import img5 from "../assets/pump/Sleeve with Stellite Coating.png";
import img6 from "../assets/pump/Split Wear Ring with Stellite Coating.png";
import img7 from "../assets/pump/Valve Stem.png";
import img8 from "../assets/pump/wear Ring.png";

const Pump = () => {
  const galleryItems = [
    { img: img1, caption: "Adapter" },
    { img: img2, caption: "Bush with Stellite Overlay" },
    { img: img3, caption: "Bush" },
    { img: img4, caption: "Shaft" },
    { img: img5, caption: "Sleeve with Stellite Coating" },
    { img: img6, caption: "Split Wear Ring with Coating" },
    { img: img7, caption: "Valve Stem" },
    { img: img8, caption: "Wear Ring" },
  ];

  return (
    <>
      <div className="forgings-container">
        <Link to="/#services" className="back-link">← Back to Services</Link>

        <h1>Pump & Valve Components</h1>
        <p className="subtitle">
          Precision components for pumps & valves — manufactured to spec,
          balanced & inspected.
        </p>

        {/* Capabilities Section */}
        <div className="forgings-sections">
          <div className="forgings-card">
            <h3>Capabilities & Scope</h3>
            <ul>
              <li>Machining from forgings, bars or castings as required</li>
              <li>
                Close-tolerance turning, milling & grinding for dimensional
                accuracy
              </li>
              <li>
                Hardfacing & overlay coatings (e.g., Stellite®) for wear
                resistance
              </li>
              <li>
                Prototype, batch & spare-part manufacturing for OEMs and
                end-users
              </li>
            </ul>
          </div>

          <div className="forgings-card">
            <h3>Typical Components</h3>
            <ul>
              <li>Valve stems, bushings, sleeves & wear rings</li>
              <li>Pump shafts, adapters & couplings</li>
              <li>Custom rings & coated parts for severe service</li>
            </ul>
          </div>
        </div>

        {/* Applications Section */}
        <section className="applications">
          <h2>Applications</h2>
          <p>
            Our pump & valve components are trusted in demanding industries
            worldwide.
          </p>

          <div className="application-grid">
            <div className="app-card">
              <FaCogs className="app-icon" />
              <h4>Process & Industrial Pumps</h4>
              <p>
                Built for high performance and reliability in process
                environments.
              </p>
            </div>

            <div className="app-card">
              <FaOilCan className="app-icon" />
              <h4>Oil & Gas Valves</h4>
              <p>
                Precision-engineered components for harsh energy sector
                applications.
              </p>
            </div>

            <div className="app-card">
              <FaWater className="app-icon" />
              <h4>Water & Utility Systems</h4>
              <p>
                Durable and corrosion-resistant parts for fluid handling and
                treatment.
              </p>
            </div>

            <div className="app-card">
              <FaTachometerAlt className="app-icon" />
              <h4>Marine & Offshore Flow Control</h4>
              <p>
                Performance under high pressure and corrosive marine conditions.
              </p>
            </div>

            <div className="app-card">
              <FaTools className="app-icon" />
              <h4>Aftermarket & OEM Spares</h4>
              <p>Reliable replacements tailored to OEM specifications.</p>
            </div>
          </div>
        </section>

        {/* Gallery Section (same as Forgings) */}
        <section className="gallery-section">
          <h2>Gallery</h2>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <Card className="gallery-card" key={index}>
                <Card.Img
                  variant="top"
                  src={item.img}
                  className="gallery-card-img"
                  alt={item.caption}
                />
              
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Pump;

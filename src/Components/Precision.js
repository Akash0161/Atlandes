import React from "react";
import "./Forgings.css"; 
import { FaCogs, FaWrench, FaTools, FaIndustry, FaDraftingCompass } from "react-icons/fa";
import img1 from "../assets/precision/IMG_7787.png";
import img2 from "../assets/precision/IMG_7788.png";
import img3 from "../assets/precision/IMG_7789.png";
import img4 from "../assets/precision/IMG_7796.png";
import img5 from "../assets/precision/IMG_7797.png";
import img6 from "../assets/precision/IMG_7799.png";
import img7 from "../assets/precision/IMG_7801.png";
import img8 from "../assets/precision/IMG_7803.png";    
import img9 from "../assets/precision/IMG_7804.png";
import img10 from "../assets/precision/IMG_7805.png";
import img11 from "../assets/precision/IMG_7806.png";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const PrecisionMachined = () => {

    const galleryItems = [
    { img: img1, caption: "Adapter" },
    { img: img2, caption: "Bush with Stellite Overlay" },
    { img: img3, caption: "Bush" },
    { img: img4, caption: "Shaft" },
    { img: img5, caption: "Sleeve with Stellite Coating" },
    { img: img6, caption: "Split Wear Ring with Coating" },
    { img: img7, caption: "Valve Stem" },
    { img: img8, caption: "Wear Ring" },
    { img: img9, caption: "Precision Component 1" },
    { img: img10, caption: "Precision Component 2" },
    { img: img11, caption: "Precision Component 3" },
  ];

  return (
    <div className="forgings-container">
       <Link to="/#services" className="back-link">← Back to Services</Link>

      <h1>Precision Machined Components</h1>
      <p className="subtitle">
        Aerospace & high-precision components manufactured to drawing and engineered for performance.
      </p>

      
      <div className="forgings-sections">
        <div className="forgings-card">
          <h3>Capabilities</h3>
          <ul>
            <li>Advanced CNC turning & milling (3-, 4-, 5-axis machining)</li>
            <li>Micron-level precision & close-tolerance machining</li>
            <li>Prototyping, batch & volume production for OEMs</li>
            <li>Heat treatment, surface coatings & dimensional inspection</li>
          </ul>
        </div>

        <div className="forgings-card">
          <h3>Materials</h3>
          <ul>
            <li>Carbon & Alloy Steels</li>
            <li>Stainless / Duplex / Super Duplex Steels</li>
            <li>Nickel Alloys, Monel, Titanium</li>
            <li>Engineering Plastics & Non-ferrous Metals</li>
          </ul>
        </div>
      </div>

      {/* Applications Section */}
      <section className="applications">
        <h2>Applications</h2>
        <p>
          Our precision machined components are integral to performance-critical systems across industries.
        </p>

        <div className="application-grid">
          <div className="app-card">
            <FaCogs className="app-icon" />
            <h4>Aerospace & Defence Components</h4>
            <p>Precision-engineered assemblies for high-reliability environments.</p>
          </div>

          <div className="app-card">
            <FaWrench className="app-icon" />
            <h4>Oil & Gas Precision Parts</h4>
            <p>Critical components for drilling, exploration & process systems.</p>
          </div>

          <div className="app-card">
            <FaIndustry className="app-icon" />
            <h4>Energy & Power Generation</h4>
            <p>Machined parts for turbines, compressors, and plant systems.</p>
          </div>

          <div className="app-card">
            <FaTools className="app-icon" />
            <h4>Marine hardware & instrumentation</h4>
            <p>Corrosion-resistant precision components for marine and automation systems.</p>
          </div>

          <div className="app-card">
            <FaDraftingCompass className="app-icon" />
            <h4>General Engineering & Robotics</h4>
            <p>Custom machined parts to support a wide range of industrial applications.</p>
          </div>
        </div>
      </section>

        {/* Gallery Section */}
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
  );
};

export default PrecisionMachined;

import React from "react";

import "./Forgings.css"; 
import { FaTools, FaCogs, FaIndustry, FaFan, FaWrench } from "react-icons/fa";
import img1 from "../assets/fabrication/Bend.png";
import img2 from "../assets/fabrication/IMG_0130.jpg";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

const Fabricated = () => {
    
     const galleryItems = [
        { img: img1, caption: "Process Line Bend" },
        { img: img2, caption: "Welded Frame Assembly" }
     ]

  return (
    <>
      
      <div className="forgings-container">
         <Link to="/#services" className="back-link">← Back to Services</Link>

        <h1>Fabricated Assemblies</h1>
        <p className="subtitle">
          Large welded fabrications, bends & ducting — built for reliability and serviceability.
        </p>

        
        <div className="forgings-sections">
          <div className="forgings-card">
            <h3>Capabilities</h3>
            <ul>
              <li>TIG/MIG/ARC welding, fit-up & dimensional verification</li>
              <li>Cutting, rolling, bending & forming</li>
              <li>Blasting & industrial painting to specification</li>
              <li>Assembly and trial-fit where required</li>
            </ul>
          </div>

          <div className="forgings-card">
            <h3>Deliverables</h3>
            <ul>
              <li>Frames, skids, risers & ducting</li>
              <li>Custom fixtures & sub-assemblies</li>
              <li>Export-grade packing & dispatch</li>
            </ul>
          </div>
        </div>

        {/* Applications Section */}
        <section className="applications">
          <h2>Applications</h2>
          <p>Our fabricated assemblies are used across diverse industrial systems.</p>

          <div className="application-grid">
            <div className="app-card">
              <FaCogs className="app-icon" />
              <h4>Ducting & Bends for Process Lines</h4>
              <p>High-strength welded ducting and process line components.</p>
            </div>

            <div className="app-card">
              <FaTools className="app-icon" />
              <h4>Frames, Skids & Platforms</h4>
              <p>Structural fabrications designed for stability and service life.</p>
            </div>

            <div className="app-card">
              <FaFan className="app-icon" />
              <h4>Industrial Ventilation / Exhaust Systems</h4>
              <p>Custom ducting and exhaust assemblies for ventilation systems.</p>
            </div>

            <div className="app-card">
              <FaIndustry className="app-icon" />
              <h4>Custom Fixtures & Assembly Jigs</h4>
              <p>Precision fabrication and jig setups for manufacturing efficiency.</p>
            </div>

            <div className="app-card">
              <FaWrench className="app-icon" />
              <h4>Plant Upgrades & Retrofits</h4>
              <p>Supporting modernization and expansion of existing plants.</p>
            </div>
          </div>
        </section>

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

export default Fabricated;

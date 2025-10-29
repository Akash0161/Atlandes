import React, { useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import Offcanvas from "react-bootstrap/Offcanvas";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";


const Navbar = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/" className="navbar-home-link" style={{display:"flex", textDecoration:"none",color:"white"}}>
              <img src={logo} alt="Atlandes Logo" className="navbar-logo" />
              <h1 className="navbar-title" style={{marginTop:"10px",marginLeft:"8px"}}>Atlandes Group</h1>
            </Link>
        </div>

        {/* Desktop Menu */}
       <ul className="navbar-right desktop-menu">
        <li><Link to="/#about">About Us</Link></li>
        <li><Link to="/#services">Services</Link></li>
        <li><Link to="/#clients">Clients</Link></li>
        <li><Link to="/#machines">Machines</Link></li>
        <li><Link to="/#quote" className="quote-btn">Request a Quote</Link></li>
      </ul>


        <div className="hamburger" onClick={handleShow} >
          ☰
        </div>
      </nav>

     
      <Offcanvas show={show} onHide={handleClose} placement="end" className="mobile-menu">
        <Offcanvas.Header closeButton >
          <Offcanvas.Title className="offcanvas-title">Atlandes Group</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
         <ul className="offcanvas-links">
          <li><Link to="/#about" onClick={handleClose}>About Us</Link></li>
          <li><Link to="/#services" onClick={handleClose}>Services</Link></li>
          <li><Link to="/#clients" onClick={handleClose}>Clients</Link></li>
          <li><Link to="/#machines" onClick={handleClose}>Machines</Link></li>
          <h5><Link to="/#quote" className="quote-btn" onClick={handleClose}>Request a Quote</Link></h5>
        </ul>

        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Navbar;

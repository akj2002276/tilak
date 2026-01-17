import { Navbar, Nav, Container, Offcanvas } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import "./Navbar.css"
import logo from "../assets/logotilak.png"

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <Navbar 
        expand="lg"
        fixed="top"
        className={`lux-navbar ${scrolled ? "scrolled" : ""}`}
      >
        <Container>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="logo-brand">
  <span className="logo-text">Tilak</span>
</Navbar.Brand>


          {/* Mobile Toggle */}
          <Navbar.Toggle 
            onClick={() => setShow(true)} 
            className="border-0"
          />

          {/* Desktop Menu */}
          <Navbar.Collapse className="d-none d-lg-block">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/" className="nav-anim-link">Home</Nav.Link>
              <Nav.Link as={Link} to="/rooms" className="nav-anim-link">Rooms</Nav.Link>
              <Nav.Link as={Link} to="/gallery" className="nav-anim-link">Gallery</Nav.Link>
              <Nav.Link as={Link} to="/contact" className="nav-anim-link">Contact</Nav.Link>
               <Nav.Link as={Link} to="/rooms" className="nav-anim-link">Book Now</Nav.Link>

              {/* <Nav.Link as={Link} to="/rooms" className="btn-theme ms-3">
                Book Now
              </Nav.Link> */}
            </Nav>
          </Navbar.Collapse>

          {/* Mobile Slide Menu */}
          <Offcanvas show={show} onHide={() => setShow(false)} placement="end">
            <Offcanvas.Header closeButton>
  <Offcanvas.Title className="logo-text">
    Tilak
  </Offcanvas.Title>
</Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column">
                <Nav.Link as={Link} to="/" onClick={()=>setShow(false)}>Home</Nav.Link>
                <Nav.Link as={Link} to="/rooms" onClick={()=>setShow(false)}>Rooms</Nav.Link>
                <Nav.Link as={Link} to="/gallery" onClick={()=>setShow(false)}>Gallery</Nav.Link>
                <Nav.Link as={Link} to="/contact" onClick={()=>setShow(false)}>Contact</Nav.Link>

                {/* <Nav.Link 
                  as={Link} 
                  to="/rooms" 
                  className="btn-theme mt-3 text-center"
                  onClick={()=>setShow(false)}
                >
                  Book Now
                </Nav.Link> */}
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>

        </Container>
      </Navbar>
    </>
  )
}

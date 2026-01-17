import { Container, Row, Col, Form, Button } from "react-bootstrap"
import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="footer-top py-5">

          {/* Column 1 - Hotel Presence */}
          <Col xs={12} md={3} className="mb-4">
            <h5 className="footer-title">Our Presence</h5>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/awards">Awards</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </Col>

          {/* Column 2 - Policies */}
          <Col xs={12} md={3} className="mb-4">
            <h5 className="footer-title">Policies</h5>
            <ul className="footer-links">
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/cookies">Cookies Policy</a></li>
              <li><a href="/terms">Terms & Conditions</a></li>
              <li><a href="/non-affiliation">Non Affiliation</a></li>
            </ul>
          </Col>

          {/* Column 3 - Services & Programs */}
          <Col xs={12} md={3} className="mb-4">
            <h5 className="footer-title">Services</h5>
            <ul className="footer-links">
              <li><a href="/day-use">Day Use</a></li>
              <li><a href="/loyalty">Loyalty Program</a></li>
              <li><a href="/media">Media</a></li>
              <li><a href="/site-map">Site Map</a></li>
            </ul>
          </Col>

          {/* Column 4 - Newsletter */}
          <Col xs={12} md={3} className="mb-4">
            <h5 className="footer-title">Join our Newsletter</h5>
            <Form className="newsletter-form">
              <Form.Group controlId="formEmail" className="mb-2">
                <Form.Control type="email" placeholder="Enter Your Email" />
              </Form.Group>
              <Form.Group controlId="formCheckbox" className="mb-3">
                <Form.Check type="checkbox" label="I agree to the privacy policy." />
              </Form.Group>
              <Button className="btn-theme w-100" type="submit">
                Get In Touch
              </Button>
            </Form>
          </Col>

        </Row>

        <hr className="footer-divider"/>

        {/* Footer Bottom */}
        <Row className="footer-bottom py-3 align-items-center">
          <Col xs={12} md={6}>
            <p>Designed & Developed by <span className="gold-text">CodePrep Academy Team</span></p>
          </Col>
          <Col xs={12} md={6} className="text-md-end">
            <p>©2025 Hotel Tilak. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

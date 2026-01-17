import SEO from "../components/SEO"
import { Container, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import "./Home.css"
import HotelSections from "./HotelSections";
export default function Home() {
  return (
    <>
      <SEO 
        title="Hotel Tilak Bhopal | Luxury Stay"
        description="Experience premium luxury stay at Hotel Tilak Bhopal"
      />

      {/* HERO SECTION */}
<section className="hero-section">
  <div className="hero-overlay">
    <Container className="hero-content text-center">
      <h1 className="hero-title animate-slide">
        Welcome to <span>Hotel Tilak</span>
      </h1>
      <p className="hero-subtitle animate-fade">
        Luxury Stay in the Heart of Bhopal
      </p>
      <Button 
        as={Link} 
        to="/rooms" 
        className="hero-btn animate-slide-delay"
      >
        Explore Rooms
      </Button>
    </Container>

    {/* Scroll Indicator */}
    <div className="scroll-indicator">
      <span></span>
    </div>
  </div>
</section>
<section style={{padding:"80px 0", background:"#111", color:"white"}}>
<Container className="hotel-info-section text-center py-5">
  <h2 className="hotel-info-title">
    Experience The Best of Bhopal
  </h2>
  <p className="hotel-info-desc">
    Located in the heart of the city, <span className="highlight-text">Hotel Tilak</span> offers unmatched comfort, modern luxury, and world-class hospitality.
  </p>
</Container>

</section>
<div>
      <HotelSections />
    </div>

    </>
  )
}

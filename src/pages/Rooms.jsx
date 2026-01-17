import rooms from "../data/rooms"
import RoomCard from "../components/RoomCard"
import { Container, Row, Col } from "react-bootstrap"
import SEO from "../components/SEO"
import "./Room.css"
export default function Rooms() {
  return (
    <>
      <SEO 
        title="Rooms | Hotel Tilak Bhopal"
        description="Explore luxury rooms at Hotel Tilak"
      />
<Container fluid className="rooms-hero text-center text-white py-5 mb-5">
  <h1 className="rooms-hero-title">Our Rooms</h1>
  <p className="rooms-hero-subtitle">Experience Comfort & Luxury at Hotel Tilak</p>
</Container>


      <Container className="mt-4">
        <h2 className="mb-4">Our Rooms</h2>
        <Row>
          {rooms.map(room => (
            <Col md={4} key={room.slug} className="mb-4">
              <RoomCard room={room} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

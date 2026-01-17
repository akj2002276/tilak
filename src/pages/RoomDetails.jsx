import { useParams } from "react-router-dom"
import rooms from "../data/rooms"
import VirtualTour from "../components/VirtualTour"
import SEO from "../components/SEO"
import { Container } from "react-bootstrap"

export default function RoomDetails() {
  const { slug } = useParams()
  const room = rooms.find(r => r.slug === slug)

  if (!room) return <p>Room not found</p>

  return (
    <>
      <SEO 
        title={`${room.name} | Hotel Tilak`}
        description={room.description}
      />

      <Container className="mt-4">
        <h2>{room.name}</h2>
        <p>{room.description}</p>
        <h5>360° Room View</h5>
        <VirtualTour image={room.tourImage} />
        <h4 className="mt-3">Price: ₹{room.price}/night</h4>
      </Container>
    </>
  )
}

import React from "react";
import Slider from "react-slick";
import { Card, Button } from "react-bootstrap";
import "./RoomCard.css";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function RoomCard({ room }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000
  };

  return (
    <Card className="room-card">
      <Slider {...settings} className="room-slider">
        {room.images?.length > 0 ? room.images.map((img, idx) => (
          <div key={idx} className="room-slide" style={{ backgroundImage: `url(${img})` }}></div>
        )) : (
          <div className="room-slide" style={{ backgroundImage: "url('/placeholder.jpg')" }}></div>
        )}
      </Slider>

      <Card.Body>
        <h5 className="room-title">{room.name}</h5>
        <p className="room-subtitle">{room.type}</p>
        <p className="room-desc">{room.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="room-price">₹{room.price}/night</span>
          <Button className="btn-theme" href={`/rooms/${room.slug}`}>
            Book Now
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

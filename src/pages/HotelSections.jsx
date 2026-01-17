import React from "react";
import "./HotelSections.css";

const sections = [
  {
    id: "lobby",
    title: "Lobby",
    subtitle: "Welcome to Hotel Tilak",
    img: "/placeholder-lobby.jpg"
  },
  {
    id: "rooms",
    title: "Rooms",
    subtitle: "Comfortable & Luxurious Stays",
    img: "/placeholder-rooms.jpg"
  },
  {
    id: "restaurant",
    title: "Restaurant",
    subtitle: "Delicious Dining Experience",
    img: "/placeholder-restaurant.jpg"
  },
  {
    id: "terrace",
    title: "Terrace",
    subtitle: "Relax & Enjoy the View",
    img: "/placeholder-terrace.jpg"
  },
  {
    id: "conference",
    title: "Conference Hall",
    subtitle: "Events & Meetings",
    img: "/placeholder-conference.jpg"
  }
];

export default function HotelSections() {
  return (
    <div className="hotel-sections">
      {sections.map((section, index) => (
        <div
          key={section.id}
          className="section"
          style={{ backgroundImage: `url(${section.img})` }}
        >
          <div className="overlay">
            <h1 className="section-title">{section.title}</h1>
            <p className="section-subtitle">{section.subtitle}</p>
          </div>

          {/* Arrow Down */}
          {index < sections.length - 1 && (
            <a href={`#${sections[index + 1].id}`} className="scroll-down">
              &#x2193;
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

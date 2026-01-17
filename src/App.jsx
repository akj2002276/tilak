import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Rooms from "./pages/Rooms"
import RoomDetails from "./pages/RoomDetails"

export default function App() {
  return (
    <>
      <Navbar />
<a
 href="https://wa.me/919999999999"
 className="btn btn-success position-fixed"
 style={{bottom:"20px", right:"20px", borderRadius:"50px"}}
>
 WhatsApp
</a>
{/* <div className="mobile-action-bar d-md-none">
  <a href="tel:+919999999999">Call</a>
  <a href="https://wa.me/919999999999">WhatsApp</a>
  <a href="/rooms">Book</a>
</div> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:slug" element={<RoomDetails />} />
      </Routes>

      <Footer />
    </>
  )
}

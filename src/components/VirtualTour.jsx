import ReactPannellum from "react-pannellum"
import "pannellum/build/pannellum.css"

export default function VirtualTour({ image }) {
  const config = {
    autoLoad: true,
    showZoomCtrl: true,
  }

  return (
    <div style={{ height: "400px" }}>
      <ReactPannellum
        id="tour"
        sceneId="scene1"
        imageSource={image}
        config={config}
      />
    </div>
  )
}

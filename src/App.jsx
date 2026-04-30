import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor] = useState("black");

  return (
    // We apply the background color and the centering logic here
    <div className="main-wrapper" style={{ backgroundColor: color }}>
      <div className="content-box">
        <h1 style={{color : 'black'}}>Current Colour: {color}</h1>

        <div className="color_name">
          <button className="red_color" onClick={() => setColor("red")}>Red</button>
          <button className="blue_color" onClick={() => setColor("blue")}>Blue</button>
          <button className="green_color" onClick={() => setColor("green")}>Green</button>
          <button className="yellow_color" onClick={() => setColor("yellow")}>Yellow</button>
          <button className="pink_color" onClick={() => setColor("pink")}>Pink</button>
        </div>
      </div>
    </div>
  );
}

export default App

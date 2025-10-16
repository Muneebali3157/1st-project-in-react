import React from "react";
import { createRoot } from "react-dom/client"; // ✅ correct import
import Child from "./assets/child.jsx"; // ✅ make sure the path is correct
import "./assets/child.css";
import carimg from './assets/dodge car pic 1.png'
import superman from './assets/images.jpeg'
import batman from './assets/images (1).jpeg'

// ✅ Define your App component
const App = () => {
  return (
    <div className="abc">
      <div className="data">
      <Child brand='Super Man' imgSrc={superman} about='this is the super man picture '/>
      </div>
      <div className="data">
      <Child brand="Dodge Car" imgSrc={carimg}  about='this car is one of the famous car in the whole world would you like to buy it'/>
</div>
<div className="data">
  
      <Child brand='Bat man' imgSrc={batman} about='this is the bat man picture ' />
      </div>

    </div>
  );
  
  // ✅ Define the Car component properly

  
};



export default App;

import React ,{useState}from "react";

function App() {

const [color, setColor] = useState('');
function handleMouseOver () {
  setColor('black');
}
const handleMouseOut = () => {
  setColor('white');
}

  return (
    <div className="container">
      <h1>Hello</h1>
      <input type="text" placeholder="What's your name?" />
      <button onMouseOver={handleMouseOver} onMouseOut={handleMouseOut} style= {{backgroundColor:color}}>Submit</button>
    </div>
  );
}

export default App;

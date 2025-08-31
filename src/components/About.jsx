import { useState } from "react";

function About() {
  const [random, setRandom] = useState(0);

  const generateRandom = () => {
    setRandom(Math.round(Math.random() * 100)); 
  };

  return (
    <div>
      <h2>About Page</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      <p>Random Number: {random}</p>
    </div>
  );
}

export default About;

import {useState, useEffect}from "react";
function CarSpeed() {
  // Array of speeds (in km/h)
  const speeds = [20, 40, 60, 80, 100, 120,140,300];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => { //runs code every X milliseconds.
      setIndex((prevIndex) => (prevIndex + 1) % speeds.length); //loops back to the first speed after the last one.
    }, 2000 ); // change speed every 2 seconds and 2000 ms = 2 seconds

    return () => clearInterval(interval); //stops the timer when component is removed, preventing memory leaks.
  }, []);

  return (
    <div>
      <h1>Car Speed Simulator</h1>
      <h2>Current Speed: {speeds[index]} km/h</h2>
    </div>
  );
}
export default CarSpeed;

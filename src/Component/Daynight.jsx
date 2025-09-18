import {useState, useEffect}from "react";
function DayNight() {  
  const modes = ["Day", "Night"];
  const [modeIndex, setModeIndex] = useState(0);

    useEffect(() => {
    const interval = setInterval(() => {
      setModeIndex((prevIndex) => (prevIndex + 1) % modes.length);
    }, 3000); // switch every 3 seconds

  return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div>
     <h2>{modes[modeIndex]} Mode</h2>
      <p>The theme changes every 5 seconds!</p>
    </div>
  );
}   
export default DayNight;


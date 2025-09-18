import { useState, useEffect } from "react";

function WatchTime(){
const times = ["1:00", "2:00","3:00", "5:00", "11:00", "12:30", "15:00"];
const [index, setIndex] = useState(0);

useEffect(()=>{
    const interval= setInterval(()=>{
        setIndex((prevIndex)=>(prevIndex+1) % times.length);
    },1000); //update every 1 second
    return ()=> clearInterval(interval);
}, []);

  return (
    <div>
      <h1>Digital Watch</h1>
      <h2>Time: {times[index]}</h2>
    </div>
  );
}

export default WatchTime;

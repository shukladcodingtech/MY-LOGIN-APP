import {useState, useEffect}from "react";

function Calendar2025(){
    const [festivals, setFestivals]= useState([]);

    useEffect(()=>{
        const data = [
            {date: "2025-01-01", name: "New Year"},
            {date: "2025-01-14", name: "Makar Sankranti"},
            {date: "2025-03-14", name: "Holi" },
            {date: "2025-08-15", name: "Independence Day"},
            {date: "2025-09-06", name:"My birthday"},
            {date: "2025-10-02", name: "Gandhi Jayanti and Dussehra" },
            {date: "2025-10-20", name: "Diwali"}
        ];
        setFestivals (data);
    },[]);
    return (
    <div>
      <h1>Calendar 2025 with Festivals</h1>
      <ul>
        {festivals.map((festival, index) => (
          <li key={index}>
            <strong>{festival.date}</strong> → {festival.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Calendar2025;


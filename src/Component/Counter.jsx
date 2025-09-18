import { useState, useEffect } from 'react';

function Counter(){
const [count, setCount]= useState(0); //setcount -update the number
const[calculation, setCalculation]=useState (0); //always stores double the count. //updates the calculation.

useEffect (()=>{
    setCalculation (()=> count * 2+2);
},[count]);

return(
    <div>
        <p>Count:{count}</p>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
        <p>calculation:{calculation}</p> 
    </div>
);

}
export default Counter;
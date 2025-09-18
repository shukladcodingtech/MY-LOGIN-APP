import { useEffect } from "react";

    function App(){
     useEffect (()=>{
   })

    function getUserData(){
     const url = "https://dummyjson.com/users";
    let response = await fetch (url)
    }
    return (
        <div>
            <h1>Get User Data from API</h1>
        </div>
    )
}
export default App
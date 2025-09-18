import React from "react";
import Sidebar from "../Component/Sidebar";
import CarSpeed from "../Component/setInterval";
import DayNight from "../Component/Daynight";
import Navigation from "../Component/Navigation";
import WatchTime from "../Component/WatchTime";
import Calendar2025 from "../Component/Calendar2025";
import Counter from "../Component/Counter";
import Notification from "../Component/Notification";

function Home() {
  return (
    <>
      <header>
        <Navigation />
      </header>

      <section>
        <div className="container mx-auto bg-yellow-500">
          <div className="flex">
            <div className="w-1/4 bg-purple-600 px-4 py-6">
              <Sidebar />
            </div>
            <div className="w-3/4 ">
              <CarSpeed />
              <DayNight />
              <WatchTime />
              <Calendar2025 />
              <Counter />
              <Notification hasMessages={true} />
              <Notification hasMessages={false} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;

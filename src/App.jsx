import { useState, useEffect } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {

  // state to hold the current time
  const [currentTime, setCurrentTime] = useState(new Date());

  // update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1>Dynamic Color Clock</h1>

      {/* display formatted date and time */}
      <p className="clock-time">
        {format(currentTime, "EEEE, MMMM do yyyy - hh:mm:ss a")}
      </p>

    </div>
  );
}

export default App;